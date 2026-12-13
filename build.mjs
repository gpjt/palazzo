// Assemble the single-file page: wwwad-core's client code (the protocol client, the chat box, visitors, portal links), the
// walking library from wwwad-walk, then src/*.js in name order, inlined into src/page.html.
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const parts = fs.readdirSync(path.join(root, 'src')).filter((f) => f.endsWith('.js')).sort();
const shared = (...f) => fs.readFileSync(path.join(root, 'node_modules', ...f), 'utf8');
const client = [['wwwad-core', 'client', 'wwwad.js'], ['wwwad-core', 'client', 'wwwad-chat.js'], ['wwwad-core', 'client', 'wwwad-visitors.js'], ['wwwad-core', 'client', 'wwwad-links.js'], ['wwwad-walk', 'wwwad-walk.js']].map((f) => shared(...f)).join('\n');
// Where the portals lead: sites.json (each site on its own port of this machine) unless WWWAD_SITES names another file,
// as `WWWAD_SITES=deploy/sites.json npm run build` does for the deployed addresses. ":8765/" means "the host this page came from, port 8765".
const sitesFile = path.resolve(root, process.env.WWWAD_SITES || 'sites.json'), sites = JSON.parse(fs.readFileSync(sitesFile, 'utf8'));
for (const name of ['amagasa', 'hainmoor', 'nerathis']) if (typeof sites[name] !== 'string' || !/^(:\d{1,5}\/|https:\/\/[a-z0-9.-]+(:\d{1,5})?\/)$/.test(sites[name])) throw new Error(`${sitesFile}: "${name}" must be like ":8765/" or "https://example.org/"`);
const sitesConstant = () => `const WWWAD_SITES = ${JSON.stringify(sites)};       // where the portals lead: see build.mjs`;
// The views through the portals: small pictures of the other places, carried in the page, because code here cannot draw another site's scene.
// The view through the portal to the street is rendered from that scene. To remake it after the street changes, in the world-wide-wad
// repository (while the street is still there):
//   node test/shot.cjs amagasa '{"w":328,"h":400,"shots":[{"out":"shots/portal_view.jpg","ui":0,"walk":[0.8,30],"yaw":0,"pitch":14,"t":4}]}'
// and copy the scene's shots/portal_view.jpg over src/portal-amagasa.jpg here.
// The picture of the palace that the other sites show is made here:   node test/shot.cjs '{"w":216,"h":450,"shots":[{"out":"shots/portal_view.jpg","ui":0,"intro":0,"fov":40}]}'
// The view through the door to the moor is a picture rendered from that site, which is in a repository of its own since 13 December 2026
// (it was made here before that). To remake it after the moor changes, in that repository:
//   node test/shot.cjs '{"w":328,"h":400,"shots":[{"out":"shots/portal_view.jpg","ui":0,"walk":[-0.5,27],"yaw":0,"pitch":8}]}'
// and copy its shots/portal_view.jpg over src/portal-hainmoor.jpg here.
// The view through the portal to Nerathis is a picture rendered from that site, which is in a repository of its own. To remake it after Nerathis changes,
// in that repository:   node test/shot.cjs '{"out":"portal-view.jpg","w":328,"h":400,"at":[0,5.2,27],"yaw":0,"pitch":3,"t":3}'
// and copy its shots/portal-view.jpg over src/portal-nerathis.jpg here.
const data = (f) => `'data:image/jpeg;base64,${fs.readFileSync(path.join(root, 'src', f)).toString('base64')}'`;
const picture = `const PICTURE_AMAGASA = ${data('portal-amagasa.jpg')};\nconst PICTURE_HAINMOOR = ${data('portal-hainmoor.jpg')};\nconst PICTURE_NERATHIS = ${data('portal-nerathis.jpg')};`;
const code = client + '\n' + sitesConstant() + '\n' + picture + '\n' + parts.map((f) => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n');
const page = fs.readFileSync(path.join(root, 'src', 'page.html'), 'utf8');
if (!page.includes('/*__CODE__*/')) throw new Error('placeholder missing');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'app.mjs'), code);                 // for `node --check`
fs.writeFileSync(path.join(root, 'dist', 'index.html'), page.replace('/*__CODE__*/', () => code));
console.log(`built dist/index.html from ${parts.length} parts and the shared code, ${(code.length / 1024).toFixed(1)} KB of script`);
