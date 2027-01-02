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
  his to set too: twelve metres, right "for now", he says. `npm run test:voice` is
  core's test of the join, in two browsers; it cannot hear.
  `docs/DESIGN.md`, "Voice chat", has the account.
- **Figures of a visitor's own** (28 December 2026): someone who has
  joined in may bring a figure in a file and be seen in it, here and
  in every site that takes them. It is wwwad-core's shared code
  (`node_modules/wwwad-core/docs/AVATARS.md` is the guide: what a
  file must be, the limits, what is known against it), added here by
  the site template's written steps, as the first trial of them.
  `place.json` turns it on (`"avatars": true`): **to turn it off,
  take that line out** and update, and the row in the You panel goes
  and everyone is under a parasol again. `docs/DESIGN.md`, "Figures
  of a visitor's own", has the account.
  - **What a visitor does.** The You panel has a row: what they wear
    ("Your avatar: walker.glb, 702 triangles", or "Your avatar: site
    default"), "Choose a file", "From an address" and "Take it off".
    A file goes to the palace's server at once to be checked; they
    are seen in it when they press Change, and Cancel forgets it.
    Their browser keeps the file for this site and sends it again
    when the server has forgotten it. An address is read by the
    visitor's own page (`https` only) and is told to nobody, the
    server included. What a visitor reads says "avatar"; these notes
    say "figure" for the thing drawn. All of that is the shared
    code's and none of it is built here.
  - **What the palace does**, in `src/85-visitors.js`: someone
    wearing one has `v.avatar`. The palace asks it for the points
    (`v.avatar.step(v.speed, dt)`), puts them in a mesh of that
    wearer's own, and stands it where they are. Everyone else is
    drawn as before. Points that come back `null`, and a `v.avatar`
    that is `null` (as it is for the first moments after someone
    arrives), mean the palace's own figure: do not decide once how a
    visitor is drawn.
  - **The manner is the palace's**: the same kind of material as the
    coats, under the same sun, darkened by the palace's shadow and
    casting none, left out of the lake's reflection, with a small
    patch of shade painted at the feet. **No parasol**, so a wearer's
    chosen colour shows nowhere but beside their name. The figure's
    own colours, its size and its shape are its owner's: do not
    scale it (not by `v.s` and `v.tall` either).
  - **Nobody out of view is worked out**, which is most of what a
    crowd costs. Keep that. At most 32 are drawn, as before.
  - **Seeing yourself** (`self: true` where `wwwadVisitors` is
    called): while the You panel is open, or the box for joining in,
    which is the same panel, the list has the visitor's own figure
    in it, marked `v.self`, standing in a frame the shared
    code places and this site dresses as a gilt picture frame
    (`.wwwad-self` in `src/page.html`; no background there, or the
    figure is covered), with the scene inside it washed out by a
    pale sheet behind the figure (`wash`, across `v.square`). It is drawn over everything, walls included
    (`ownMaterial`, `overAll`, `ownPlain`): its own avatar, or the
    palace's coat and a parasol of the colour picked. It has no patch
    of shade, since it does not stand on the ground. Anything new
    that is done to everyone in the list must decide what it does
    with `v.self`.
  - **A figure is a stranger's choice of shape and colours, and
    nothing else**: no text, no pictures, and numbers checked twice.
    A wearer's name, a file's name and anything the server says of a
    file are still untrusted text, which the shared code shows as
    text. **A figure is not private**: the server gives it to anyone
    who asks for it by its address. Do not tell a visitor otherwise.
  - `npm run test:avatar` is core's test of the drawing and of the
    join, and writes eight pictures (`shots/avatars_*.jpg`). **Look
    at them** after any change to how figures are drawn or to the
    panel: the checks count triangles and cannot tell a figure from a
    heap of them. `avatars` in `test/site.cjs` says where the four
    test figures stand, on the terrace. `__dbg.drawVisitors` gives
    each made-up visitor a coat, as `dress` would.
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
npm test            # check, then test:page, test:walk, test:pictures, test:presence, test:portal, test:voice, test:avatar
npm run serve       # http://127.0.0.1:8766/
npm run shot -- '{"shots":[{"out":"shots/look.jpg","place":1}]}'     # a picture, to be looked at
npm run test:tour   # builds, then the tour's bar and its stops, at a desktop's shape and a phone's (src/82-tour.js)
```

The tests assert: a failed check prints `FAIL` and the exit code is 1.
They check behaviour, not appearance, so pictures still have to be looked
at. Run browser tests one at a time: several software-rendered browsers
at once make screenshots time out. Another site's tests on the same
machine count too: the tools wait for those by themselves (since
wwwad-core `47b8c79`), and say whose they are waiting for. They need a
network connection for the page's web fonts (`NO_FONTS=1` tests the
fallback instead).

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
- **Make it easy for Giles to look too.** When he says to try
  something that can be seen, what comes back from you is links that
  open the page at views of it, and not a description of it. It is
  built in for good when he has looked and said it is right.
  "Showing the owner", below, has how.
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
- **A deploy is the whole update whenever `package.json` or
  `place.json` is touched**, whatever the change is for: a pin moved
  for a test tool alone has still moved. Never give Giles an
  `npm ci` without `uv sync` and a restart after it: it takes the
  server's `.venv` away, and the site then runs from memory until it
  next restarts and cannot (`docs/DEPLOY.md`, "Updating" and "Left
  with no `.venv`"). Say which update it is by looking at those two
  files in the commits being deployed, not by what the change means.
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

## Showing the owner

Giles cannot review the palace by reading what you say you built,
any more than you can by reading code. The way of working that has
served best in the project's sites (this is the site template's
section of the same name, with the palace's own names in it; Giles
is the owner it speaks of):

1. The owner says what they would like, or you suggest something and
   say briefly what you would do. Once they have said to try it, or
   to build what was their own idea, that is the go-ahead: do not ask
   twice.
2. **You build the least that shows it, look at it yourself, and send
   links** that open the page at views of it, with what you make of
   it.
3. They look, usually on a phone, and say what they think. You change
   it and they load the same links again, as often as it takes.
4. When they say it is right, it is finished properly (tests, notes)
   and it stays. Until then it is a trial. "That is right" is not
   "commit it" ("Rules").

The links are there to get the two of you standing in the same spot.
What is said there can go anywhere. An owner who starts on another
idea while looking at this one is doing what the views are for: go
with them, and do not hold them to the question you asked.

This is for whatever one visitor can see or hear. For sign-in,
putting the site on the web or a fix to a test, a test's result or a
plain account is the answer. For what visitors see and hear of each
other (whether two figures' eyes meet, how a voice carries), give the
owner a short script for two devices: what to do on each, in order,
and what should then be seen or heard.

In the order you will come to them:

- **Settle how Giles will look at work in progress, if it is not
  settled.** He looks mostly on a phone. The working copy is served
  to it by `npm run serve -- --host <address>`, the address being one
  of this machine's on a private network of his (ask him for it the
  first time), with no sign-in set up, so that every visitor there
  is a watcher. Which network the machine is opened to
  is his decision, **and the address is his: do not write it in the
  repository**, nor the machine's name. Before you send a first
  link, check that the server answers at it, with the page you have
  just built (`npm run build`; nothing is restarted). If his device
  cannot reach this machine at all, send pictures (`npm run shot`)
  and say that a link would be better.
- **One question at a time, and the smallest thing that settles it.**
  One tree stood in an empty glasshouse settles how big the trees
  are, and the garden is then designed round a tree that is known to
  be right. A whole garden built first is expensive to think again
  about. Small is not rough: the one tree must be finished enough to
  judge what standing under it is like.
- **Decide where the owner will stand as you decide what to build.**
  Ask yourself from where the thing will be judged, and what must be
  in view together for that. It often changes what you build.
  Something that passes, and a thing that records its passing, want
  one view with both in it and one close on the record, both at the
  same moment. Sometimes what is to be judged is going from one spot
  to another (through a doorway, round a corner, past something that
  hides something else), and no view from one spot shows it: start
  the owner where the movement starts, and say what to do.
- **Choose the views that help them judge it.** A tour is a list in
  `src/82-tour.js` and a view is a row of it, a stop; the top of
  that file says all that a stop can hold. `?tour=palace.shore`
  after the page's address opens the page there, alone, with arrows
  to the tour's other stops. Every stop is there because it helps
  the owner judge something. Sometimes that is one stop; a walk
  through a new part of the place may be twelve. Do not make a tour
  because this file says to: a lamp moved a little is one link to a
  stop that is there already, and a sentence. For a thing nobody can
  walk close to, a stop can bring the view nearer (`zoom`). For
  something that moves, give the stop a time (`t`) a second or two
  before the moment worth seeing: the owner sees it at once, and
  again by pressing the stop's name. That works because every moving
  thing here goes by the page's one clock, which a stop can set. If
  you make something go by the time of day, so that all visitors see
  it together, give it a clock that a tour can set as well, and see
  that all that depends on the moment agrees when it is played again:
  the train, the pen that records it, and what is already drawn on
  the paper.
- **Let the owner try a choice with their own hands.** Where the
  question is which of two looks better, or how much of something is
  right (a colour, a size, a speed), a switch or a slider on the
  page, for a while, answers it faster than rounds of pictures: how
  loud each of the palace's sounds is was set that way. Show the
  number it is at, so that they can send it back to you. A setting
  in the address (`?tour=palace.shore&paint=off`) is kept from
  stop to stop, so two links can show the two ways. When the choice
  is made, write the number into the code and take the control out.
- **Look at every stop yourself before you send it**, as the owner
  will see it: with the bar, and at a phone's shape as well as a
  desktop's.

  ```
  npm run build
  npm run shot -- '{"w":390,"h":780,"address":"?tour=palace","shots":[{"out":"shots/try.jpg","tour":"palace.shore"}]}'
  ```

  (`npm run shot` does not build the page here: build first.) See
  that the thing is in the view at all, and not under the bar: a
  good view of the garden is the wrong link if a hedge stands
  between it and what you changed. Run the tests that bear on the
  change too (`npm run test:walk` after a change to what is solid).
  The owner should not be the first to find that a trial is broken.
- **Send the links, and say what you make of it.** The owner has a
  collaborator who has looked, and not only a builder. Say what
  changed and what did not, give each link whole with what to look
  for, and say what you think. If a choice is left, or you are
  unsure of something, say what. Like this (the address is made up):

  > The houses across the lake are drawn a little nearer in depth,
  > which should stop the flicker at their waterline. Nothing else
  > has changed.
  >
  > http://192.0.2.10:8766/?tour=palace.shore
  > The far shore, brought near. Look slowly left and right: it was
  > under the houses that it flickered.
  >
  > http://192.0.2.10:8766/?tour=palace.terrace
  > The same shore as a visitor first sees it.
  >
  > Brought near, I can still catch it once or twice in a slow turn.
  > From the terrace I cannot see it at all. Is what is left worth
  > another go, to you?

  Do not find a doubt to fill the space. Sometimes the whole message
  is one link and "I think we have it." For a long tour, send the
  link to its start and perhaps two stops worth going straight to.
- **When the owner says something is wrong, keep everything that was
  right**: what they had agreed to, and the stop and the moment they
  looked from, so that they compare like with like. If they tell you
  where they stood when they saw a fault (`#position=on` after the
  address shows it), make that the first stop of what you send back.
- **Afterwards**, keep the tours that show something the owner
  agreed to, and say in `docs/DESIGN.md`, with the thing itself,
  which link shows it (`?tour=palace.shore`). Take out those of
  trials that were dropped. A tour on the published site can be
  opened by anyone who has its address.

## Owner preferences

- Giles reviews design decisions. If a change contradicts the design
  note, stop and raise it; do not quietly redesign.
- Say what a claim rests on: read in the source, shown by a test,
  documented, or only plausible.
- Commit or push only when asked. Commit directly to `main`.
- **Deploy commands, and what to try after them, are given only
  once what they deploy is pushed.** Ask whether to commit and push
  in a message with no deploy command in it, and give the commands
  in the message that reports the push. A command that stands above
  a closing question is easily run before the question is read
  (Giles, 2 January 2027).
