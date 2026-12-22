# Palazzo Lariano

An idealised lakeside palace in daylight: a World-wide WAD site, built on
`wwwad-core` and `wwwad-walk`. Read `docs/DESIGN.md` before changing
anything: it says what the place is, how it is built, and what to know
before editing it. The project's wider decisions are in `DESIGN.md`
of the `world-wide-wad` repository (decision 24 is why this repository
exists); the protocol is `node_modules/wwwad-core/docs/PROTOCOL.md`.

## State of the repo

- The scene is the project's first. It was kept in `world-wide-wad` and
  moved here with its history on 13 December 2026. Nothing about the
  place changed in the move: the same palace, the same walking routes. What
  changed is where the shared code comes from (`node_modules`) and that
  the tests are this repository's own.
- `src/*.js` the scene, joined in name order; `src/page.html` the page.
  `build.mjs` joins wwwad-core's client files, wwwad-walk and the scene
  into `dist/index.html`. `place.json` is what the server is told about
  the place. `npm run serve` runs wwwad-core's server (its `scripts/serve.cjs`).
- `static/pictures/`: the views through the three doors. They are files
  served beside the page, not part of it (since 17 December 2026;
  wwwad-core's `docs/STATIC.md`). `place.json` lists the folder under
  `static`, and `docs/DESIGN.md` ("The views through the doors") says
  how the doors use them. A door whose picture has not come shows only
  mist: the place must start and work without them.
- The three doors lead to Amagasa Street, the Interstice and
  Nerathis. The one in the tempietto led to Hainmoor until 18
  December 2026, when Giles had it given to the Interstice (the hub:
  decision 31 in `world-wide-wad`'s design note); its place is
  "Interstice door", and "Hainmoor door" is gone (`docs/DESIGN.md`,
  "The door to the Interstice").
- **Voice chat** (22 December 2026): people who have joined in can
  talk, each voice quieter with distance and from the side its
  speaker is on. It is wwwad-core's shared code
  (`node_modules/wwwad-core/docs/VOICE.md` is the guide), added here
  by the site template's written steps, as a trial of them.
  `place.json` turns it on (`"voice": {"radius": 12}`);
  `src/87-sound.js` tells the shared code where people are and which
  way is the visitor's right; `src/page.html` gives the sound
  controls two empty elements, `#sound` and `#soundBox`. The palace
  makes no sound of its own, so the loudspeaker is voices alone and
  is shown only to someone who has joined in. **The microphone is
  turned on only by the visitor's own press, in this visit**: never
  from memory, a link, or code here. Nothing a microphone picks up is
  kept or logged. How the controls behave is core's and was designed
  with Giles: change it only at his word, and there. The reverb's
  numbers (`tune` in `src/87-sound.js`) are his, set by ear on 22
  December 2026: change them only to numbers he gives. The radius is
  his to set too, and is still the twelve metres it began with. `npm run test:voice` is
  core's test of the join, in two browsers; it cannot hear.
  `docs/DESIGN.md`, "Voice chat", has the account.
- **The buttons at the top are round pictures** (22 December 2026),
  where Places and Full screen were words: the two are still this
  page's buttons, worked by the walking library, and are given their
  pictures by `wwwadIcon` in `src/90-player.js` (wwwad-core's
  `wwwad-icons.js`).
- If the Places change (`PLACES` in `src/90-player.js`), change
  `place.json` too: the server uses that list to tell a menu jump from an
  impossible move. The portal test checks that the two agree.
- `test/`: `site.cjs` says what the shared test tools need to know
  about this site (its name, its test flag, where to stand, its
  portals); `walk.json` are its walking routes.
  The tools themselves are in `node_modules`: wwwad-core's `test/tools/`
  (`prod`, `fail`, `shot`, `voice`) and wwwad-walk's (`prod`, `live`, `presence`,
  `portal`), each with a `docs/TESTING.md` beside it that says what they
  need of the page. Until 14 December 2026 this repository had its own
  copies. A fix to a tool is made in its library, and this site pinned
  to the new commit.
- Nothing about a bot is here (decision 29 in `world-wide-wad`'s design
  note). A bot has a repository of its own, and what lets it in is a
  line in the list of bots on the machine. Do not add bot code, service
  files or tests to this repository.
- `docs/DEPLOY.md`, `deploy/palazzo.service` and `deploy/nginx.conf` (this
  site's part of the web server's configuration): how it is deployed at
  `palazzo.gpjt.dev`.
- Deployed from this repository: Giles confirmed on 14 December 2026 that
  the swap was done and tested. The copy in `world-wide-wad` was then
  removed; this is the only one. The tests run in headless Chromium
  only.

## Commands

```
npm run check       # build + syntax check
npm test            # check, then test:page, test:walk, test:pictures, test:presence, test:portal, test:voice
npm run serve       # http://127.0.0.1:8766/
npm run shot -- '{"shots":[{"out":"shots/look.jpg","place":1}]}'     # a picture, to be looked at
```

The tests assert: a failed check prints `FAIL` and the exit code is 1.
They check behaviour, not appearance, so pictures still have to be looked
at. Run browser tests one at a time: several software-rendered browsers
at once make screenshots time out. They need a network connection for the
page's web fonts (`NO_FONTS=1` tests the fallback instead).

`test/walk.json` holds the expected end point of every leg of the walking
routes. If a deliberate change to geometry moves them, check the new
routes by eye and then re-record with `RECORD=all npm run shot --
walk.json`, which rewrites every expectation in the file: look at each
one it changes (`git diff test/walk.json`). For a route just added,
`RECORD=new npm run shot -- walk.json` records only the entries that
have no expectation, and writes nothing if one that has fails.
(`RECORD=1`, the old way, is refused since wwwad-core `73d34c3`.)
Never re-record just to make a failure go away. Every route's result
also has `y0`, the height it set off from: a floor built over a
route's starting point shows there first.

## Rules for working here

- **Look at what you build.** A 3D scene cannot be reviewed by reading
  code. After any visual change, render pictures with `npm run shot` and
  view them. After any change to geometry or colliders, run
  `npm run test:walk`.
- **The page works alone.** With the server unreachable it must still
  load and be walkable, empty of other people.
- **What is shared lives in its own repository.** Presence, chat, portal
  links and the server are `wwwad-core`'s; walking is `wwwad-walk`'s.
  Change them there, test them there, then pin this site to the new
  commit: `npm install "git+https://github.com/gpjt/<repo>.git#<commit>"`
  (editing the commit in `package.json` and running `npm install` keeps
  the old one, because the lock file still names it). Do not keep a
  private copy here. Rendering code is this site's own.
- **Names and chat are untrusted text.** Never put them into `innerHTML`,
  a shader or a URL without escaping. Use `wwwadCleanName`,
  `wwwadCleanText` and `wwwadCleanColour` from core.
- **Keys and people's addresses never go in the repo.** Do not ask Giles
  to paste a secret into a conversation.
- **A change to the protocol is a design decision**, made in core and
  raised with Giles first.
- No real brands, people or copied artwork. At present, textures
  are painted in code; a picture of our own (a photograph Giles took,
  say) may be used where it is the better way (decision 17). The three
  pictures in `static/pictures/` are the views through the portals,
  rendered from the other sites' own scenes; `docs/DESIGN.md` says how
  each is remade.
- One required runtime dependency: three.js 0.185.1 from jsDelivr. The
  web fonts (Bodoni Moda and Figtree, from Google Fonts) are
  optional: the page must work and look acceptable without them.
- Phones matter as much as desktops. Test touch as well as keyboard and
  mouse.

## Owner preferences

- Giles reviews design decisions. If a change contradicts the design
  note, stop and raise it; do not quietly redesign.
- Say what a claim rests on: read in the source, shown by a test,
  documented, or only plausible.
- Commit or push only when asked. Commit directly to `main`.
