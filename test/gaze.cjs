// Where someone is looking, up or down: wwwad-core's real server, and two real pages of the palace in one browser. One
// visitor looks up and down; the other's page must be told, and must tip her figure's head as far (src/85-visitors.js).
// It cannot show that the head looks right: the pictures it leaves in shots/ are for a person to look at.
//   node test/gaze.cjs       (from this folder, after building)
const path = require('path');
const { startServer, asUser } = require('wwwad-core/test/server.cjs');
const { site, launch, serveLibrary, watch, checker, GL } = require('wwwad-core/test/tools/browser.cjs');

const SITE = site(), AT = SITE.presence;
const { check, finish } = checker();

(async () => {
  const server = await startServer({ place: SITE.place, page: SITE.page });
  const browser = await launch(GL), errs = [];
  const until = (page, js, ms = 20000) => page.waitForFunction(js, null, { timeout: ms }).then(() => true, () => false);
  // A visitor who signs in (to the stand-in for Google and back, which loads the page again) and joins in under a name.
  async function visitor(name, email) {
    const context = await browser.newContext({ viewport: { width: 480, height: 480 } }), page = await context.newPage();
    await asUser(context, email);
    watch(page, errs, name + ' ');
    await serveLibrary(page);
    await page.addInitScript(([flag, cfg]) => { window[flag] = cfg; }, [SITE.flag, Object.assign({ manual: false }, AT.cfg)]);
    await page.goto(server.http);
    await page.waitForFunction('window.__ready === true', null, { timeout: 180000 });
    await page.waitForFunction(() => { const b = document.querySelector('.wwwad-join'); return b && !b.hidden; }, null, { timeout: 60000 });
    await page.evaluate(() => { window.__before = true; });
    const back = page.waitForResponse((r) => r.url().includes('/auth/google/callback'), { timeout: 30000 });
    await page.click('#chat .wwwad-join'); await back;
    for (let tries = 0; ; tries++) {
      try { await page.waitForFunction('window.__ready === true && !window.__before', null, { timeout: 180000 }); break; }
      catch (err) { if (tries > 5 || !/context|navigat/i.test(err.message)) throw err; }
    }
    await page.waitForFunction('!document.getElementById("who").hidden', null, { timeout: 30000 });
    await page.fill('#name', name); await page.press('#name', 'Enter');
    await until(page, 'document.body.dataset.net === "on"');
    return page;
  }
  try {
    const ada = await visitor('Ada', 'ada@example.com'), ben = await visitor('Ben', 'ben@example.com');
    // Ben stands three metres in front of Ada and looks back at her. A heading of 0 looks along -z, which is the way she faces.
    await ben.evaluate((at) => __dbg.view({ walk: [at[0], at[1] - 3], yaw: 180, pitch: 0, ui: 0 }), AT.front);
    check('each sees the other', (await until(ada, '__dbg.net.visitors.size === 1')) && (await until(ben, '__dbg.net.visitors.size === 1')));
    // What Ben's page is told of her look, and how far it has tipped her head: read from where the head is drawn, against
    // where the rest of her is.
    const seen = () => ben.evaluate(() => {
      const T = __dbg.THREE, v = [...__dbg.net.visitors.values()][0], body = new T.Matrix4(), head = new T.Matrix4();
      const heads = __dbg.scene.getObjectByName('visitor heads'), figures = __dbg.scene.children.find((o) => o.isInstancedMesh && o.material === heads.material && o !== heads);
      figures.getMatrixAt(0, body); heads.getMatrixAt(0, head);
      const e = body.invert().multiply(head).elements;      // a turn about x, and a shift that keeps the neck where it was
      return { told: v.pitch, drawn: -Math.atan2(e[6], e[5]), neck: [e[13] + 1.52 * e[5], e[14] + 1.52 * e[6]], heads: heads.count };
    });
    const looks = async (degrees, name) => {
      await ada.evaluate(([at, pitch]) => __dbg.view({ walk: at, yaw: 0, pitch }), [AT.front, degrees]);
      await until(ben, `Math.abs([...__dbg.net.visitors.values()][0].pitch - ${degrees * Math.PI / 180}) < 0.01`, 8000);
      await ben.waitForTimeout(300);
      await ben.screenshot({ path: path.join(SITE.shots, 'gaze_' + name + '.jpg'), type: 'jpeg', quality: 85 });
      return seen();
    };
    const up = await looks(20, 'up'), down = await looks(-60, 'down'), level = await looks(0, 'level');
    check('Ada looks up twenty degrees: Ben\'s page is told, and tips her figure\'s head up that far', up.heads === 1 && Math.abs(up.told - 0.349) < 0.01 && Math.abs(up.drawn - 0.349) < 0.01, up);
    check('the head turns about its neck, which stays where it was', Math.abs(up.neck[0] - 1.52) < 1e-4 && Math.abs(up.neck[1]) < 1e-4 && Math.abs(down.neck[0] - 1.52) < 1e-4 && Math.abs(down.neck[1]) < 1e-4, [up.neck, down.neck]);
    check('she looks sixty degrees down: he is told that, and her head tips as far as a neck goes and no further', Math.abs(down.told + 1.047) < 0.01 && Math.abs(down.drawn + 0.6) < 0.001, down);
    check('and level again', Math.abs(level.told) < 0.01 && Math.abs(level.drawn) < 0.01, level);
    check('no errors or warnings on either page', errs.length === 0, errs);
  } finally { await browser.close(); await server.stop(); }
  finish();
})().catch((err) => { console.error(err); process.exit(1); });
