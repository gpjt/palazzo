# Palazzo Lariano

An idealised palace on an imagined lake, in daylight. A forecourt on the
landward side; a central block with a great hall and a loggia, and two
wings; a terrace over the lake; a double stair down to a parterre with a
fountain; a quay with steps into the water; and a tempietto along the
shore. Other visitors are figures in long linen coats, each under a
parasol of their own colour, unless they have brought a figure of
their own.

It is a World-wide WAD site. The project's decisions are recorded in
`DESIGN.md` of the `world-wide-wad` repository, by number; this note
is about this place only.

## Where it came from

The palace was the project's first scene. It was written in a chat
session and published as a single page, then kept in `world-wide-wad`
(as `scenes/palazzo`), where it gained presence and chat, its portals,
and the shared libraries that were drawn out of it and the other scenes.
It was deployed from that repository on 10 December 2026.

On 13 December 2026 it was moved here with its history, the second of
the three walking sites to get a repository of its own (decision 24;
Hainmoor was the first). It now takes the protocol client, the chat box,
the visitors code, the portal links and the server from `wwwad-core`,
and walking from `wwwad-walk`, both as git dependencies pinned to a
commit. The scene's own files did not change in the move, apart from
comments and two test hooks; its walking routes (`test/walk.json`) pass
unchanged.

## What the move showed

1. **It went as Hainmoor's did.** Core's client files and `wwwad-walk`
   replaced the copies in `world-wide-wad` with nothing in `src/` having
   to change. (Shown by this repository's tests.)
2. **The test tools were copied a fourth time**, from Hainmoor's, and
   differ from those only in names, the palace's lighter settings for
   software rendering, and where things stand. Giles, 13 December 2026: the duplication
   is to be addressed once the street has moved too; how is recorded as
   open in `world-wide-wad`'s design note.
3. **The portal test checks this side only**, with plain web servers
   standing in for the other three sites, as Hainmoor's does. Until this
   move the palace and the street were the last two real sites that one
   test walked a browser between.

**Since then (14 December 2026):** the copied test tools are gone from
this repository. They are shared: wwwad-core's `test/tools/` and
wwwad-walk's, run from `node_modules` and told about this site by
`test/site.cjs`. The checks are the ones the copies made, by name, apart
from two in the published-page test that were each split in two. What
the tools need of a page is now written down, in each library's
`docs/TESTING.md`.

## The files

Test flag `window.__PALAZZO_TEST__`; served on port 8766. Real lights: a
sun with shadows and one point light. Stock three.js materials, one
custom shader, and the stock `Water` for the lake. No post-processing.

- `00-core.js` renderer, camera, quality settings (`Q`), helpers
- `10-textures.js` painted textures; UVs are in metres
- `30-builders.js` geometry builders, `colliders`, `floors`
- `40-terrain.js` one height function from the quay to the far mountains
- `50-sky-water.js` sky, sun and the lake
- `60-palace.js` central block with great hall and loggia, two wings
- `70-grounds.js` terrace, forecourt, double stair, parterre, quay,
  tempietto
- `75-portal.js` the three stone doorways: to Amagasa Street in the
  archway under the stair landing, to the Interstice in the middle of
  the tempietto (until 18 December 2026 that door led to Hainmoor), to
  Nerathis at the foot of the quay's water steps. Their
  looks (one door shader, coloured for each), the links they follow
  (`PORTALS`), and the label that names the destination
- `80-plants.js` instanced plants
- `85-visitors.js` how other people look, a figure of their own
  included ("Figures of a visitor's own", below), and what core's
  visitors code needs to know about the palace
- `87-sound.js` what core's voice chat and sound controls need to know
  about the palace ("Voice chat", below)
- `90-player.js` the places, what wwwad-walk needs to know about the
  palace (its ground rule), the pictures on the Places and Full
  screen buttons, then the frame loop, the resolution tuner, start-up
  and the tests' hooks
- `test/smoke.html` a small page left from when the scene was first
  made, which no test uses

## Things to know before editing it

- **Static geometry is batched.** Builders add geometry to a list for
  each material; everything is merged into a few meshes at the end.
- **Collision data is explicit.** `colliders` holds boxes and posts;
  `floors` holds walkable surfaces, whose height may be a function for
  ramps and stairs.
- **The ground is the floors, and the land where there is no floor**
  (`groundAt`). The lake is refused: `refuse` turns back any step onto
  ground lower than 0.12 m, except down the quay's water steps, where
  the door to Nerathis stands.
- **The shadow map is drawn once** (`shadowMap.autoUpdate = false`),
  because the sun and the scenery never move. So other visitors cast no
  real shadow: each has a painted patch of shade at its feet. Anything
  new that moves will not cast one either.
- **Phones get a lighter tier** (`Q`): smaller shadow map and
  reflection, coarser terrain, fewer trees. The frame loop also lowers
  the resolution when frames are slow.
- **The portal pictures are renderings of the other sites' scenes**,
  kept as files beside the page: "The views through the doors", below,
  says how the doors use them and how each is remade, and how the
  picture of the palace that other sites show is made here.
- **A portal names the place it leads back to** (`back` in `PORTALS`),
  and each other site's portal here asks for that place by name
  (`#arrive=amagasa-door`, `#arrive=interstice-door`,
  `#arrive=nerathis-door`). Those three places are left out of the
  Places menu (`OFF_MENU` in `src/90-player.js`), so that the doors are
  found by walking: decision 25 in `world-wide-wad`'s design note, 14
  December 2026. Renaming one of those three places breaks
  the way in from another site, which no test here can see. A name
  the palace does not have puts the visitor on the terrace, the first
  place (`walker.startPlace` in `90-player.js`): that is where
  Hainmoor's portal, which asks for `hainmoor-door`, now leads, and
  where the Interstice's door leads until it asks for
  `interstice-door`.
- Plants are placed from seeded random streams. Changing a seed or a
  count moves things, so run `npm run test:walk` afterwards.

## The views through the doors

Each door shows the place it leads to: a small picture of that site's
scene, because code here cannot draw another site's scene. The three
are `portal-amagasa.jpg` (46 kB), `portal-interstice.jpg` (78 kB: a
pen drawing, all fine lines, which does not pack down as the others
do) and `portal-nerathis.jpg` (21 kB), in `static/pictures/`.

**They are files beside the page, since 17 December 2026** (decision 30
in `world-wide-wad`'s design note; wwwad-core's `docs/STATIC.md` is the
account of such files). Until then the build wrote them into the page
as text, and the page was 316 kB; then it was 218 kB. `place.json` lists
the folder under `static`, with the name `pictures` and the address
`/static/pictures/`. The build writes that name and address into the
page (`build.mjs`), and `75-portal.js` asks for each picture by name
(`wwwadStatic('pictures', ...)`) as it makes the door. The doors
themselves are drawn exactly as before. Amagasa Street made the same
move first, the same day; its design note has the fuller account.

- **A door does not wait for its picture.** The place starts without
  them. Until a picture has come, and for good if it never does, the door shows only its mist
  (`uHas` in the shader), and the door leads there all the same.
- **Everything in `static/pictures/` is public**, sent to anyone who
  asks. Put nothing there that is not meant to be published.
- **A picture's name is in two places**: the file's own, and
  `75-portal.js`. A name that matches no file fails `npm test`: the shared
  tools count a file the page asked for and did not get as a failure.
- **Opened from disk, with no server, the doors have no pictures.** A
  browser will not give a page opened from disk a picture to draw a 3D
  scene with. The place is otherwise the same. Giles, 17 December
  2026: opening the page from a file is an edge case that need not be
  supported, there being no other people and no sign-in that way
  either.
- **The tests' hooks.** `__dbg.loaded()` settles when every picture has
  come or been given up, and says which came; `__dbg.doors()` says which
  doors are showing theirs. `test/doors.json` requires all three and
  pictures each door; `test/doors-without.json` has the tools withhold
  the files, requires none, and takes the same pictures
  (`npm run test:pictures`).
- **Who sends them** is a matter for whoever deploys: the site's own
  server by default, and nginx as `docs/DEPLOY.md` has it.

**Where each picture comes from.** Each is rendered from the other
site's scene, in that site's repository, and copied here. These are the
commands as they were recorded when each was made; they have not been
run again since.

- The street, in `gpjt/amagasa`:

  ```
  npm run shot -- '{"w":328,"h":400,"shots":[{"out":"shots/portal_view.jpg","ui":0,"walk":[0.8,30],"yaw":0,"pitch":14,"t":4}]}'
  ```

  and copy its `shots/portal_view.jpg` over
  `static/pictures/portal-amagasa.jpg` here.
- The Interstice, in `gpjt/interstice` (made on 18 December 2026 at
  its commit `207d87f`, in a copy of that repository, so as to leave
  nothing behind in a repository another session keeps):

  ```
  npm run shot -- '{"w":328,"h":400,"shots":[{"out":"shots/portal_view.jpg","ui":0,"place":4,"pitch":7,"fov":44,"t":3}]}'
  ```

  (`npm run shot` builds first there) and copy its
  `shots/portal_view.jpg` over `static/pictures/portal-interstice.jpg`
  here. Place 4 there is "Palazzo door", just inside its door to the
  palace: the picture is what a visitor sees on stepping through.
- Nerathis, in `gpjt/nerathis`:

  ```
  node test/shot.cjs '{"out":"portal-view.jpg","w":328,"h":400,"at":[0,5.2,27],"yaw":0,"pitch":3,"t":3}'
  ```

  and copy its `shots/portal-view.jpg` over
  `static/pictures/portal-nerathis.jpg` here.

A replaced picture needs no build: the page holds only its name.

**The picture of the palace that other sites show** is made here, with
the overview camera (`walker.mode === 'intro'`), which nobody reaches
by walking:

```
npm run shot -- '{"w":216,"h":450,"shots":[{"out":"shots/portal_view.jpg","ui":0,"intro":0,"fov":40}]}'
```

Nerathis shows a wider one (since 18 December 2026, when its portal to
the palace moved to the opening of its tower at the waterline), made
the same way:

```
npm run shot -- '{"w":328,"h":400,"shots":[{"out":"shots/portal_view_wide.jpg","ui":0,"intro":0,"fov":40}]}'
```

Nerathis's design note says why the height of the lake's edge in that
picture matters there.

## The door to the Interstice

On 18 December 2026 the door in the tempietto, which had led to
Hainmoor, was given to the Interstice (`gpjt/interstice`; decision 31
in `world-wide-wad`'s design note): the project's hub, a tower with a
door to every site, so that a site with one portal, to it, is joined
to all the rest. Giles chose to replace the moor's door and not to
add a fourth. The way from the palace to Hainmoor is now through the
Interstice.

- **The door is where it was and as it was built**: the same
  surround, sill and tablet in the middle of the tempietto, walked
  into from either side. No geometry and no collider changed, and the
  walking routes pass as recorded.
- **What changed to the eye:** the tablet reads INTERSTICE; the door's
  two colours are those of paper and of ink, where the moor's were
  silver and grey-green; through it is a pen drawing; and the moor's
  fog no longer lies on the temple floor.
- **The place by it is "Interstice door"**, where "Hainmoor door"
  was: the same spot, facing the garden, left out of the Places menu.
  `place.json` has it. "Hainmoor door" is gone.
- **It asks the Interstice for `palazzo-door`**, the place there that
  is just inside its door to the palace.
- **The other ends.** The Interstice's door to the palace asks for
  "Terrace" as built: changing it to ask for `interstice-door` is for
  that site's repository. Hainmoor still has a gate to the palace,
  which asks for `hainmoor-door`; its visitors now arrive on the
  terrace. What becomes of that gate is settled when Hainmoor gets
  its own portal to the Interstice.

## Voice chat

Added on 22 December 2026. People who have joined in can talk: each
hears the others within twelve metres, quieter with distance and from
the side they are on. All of it is wwwad-core's shared code, which
began in Amagasa Street and went through Nerathis before it was
shared (`node_modules/wwwad-core/docs/VOICE.md`; the street's
`docs/DESIGN.md` has how the controls came to behave as they do).

**It was added by the site template's written steps** (its
`CHANGES.md`, 22 December 2026, "What to do in an earlier copy"), as
a trial of them: the palace was not made from the template, but is
laid out as it is. The steps were followed in order, and what they
left out was written back into the template:

- The row of buttons is wider (five for someone who has joined in),
  and the palace's title ran under it on a phone. The title now moves
  down below 440 px, where it did below 380.
- Core's voice test gave a page thirty seconds to leave for sign-in.
  Two software-rendered copies of the palace took longer, and the
  test stopped there. It gives two minutes now (core `a73b154`).
- The voice test needs the same thinned-out scene as the presence
  test (`voice` in `test/site.cjs` has the same `cfg`).

Nothing else was needed beyond what the steps say.

**What is the palace's own:** `src/87-sound.js` (the template's file,
with its comments turned to the palace), the two empty elements in
`src/page.html`, `"voice": {"radius": 12}` in `place.json`, and the
`voice` entry in `test/site.cjs`, which stands the two on the
terrace. The palace makes no sound, so the loudspeaker is voices
alone and only someone who has joined in sees it or the microphone.

**The reverb is Giles's, set by ear** on the deployed palace on 22
December 2026, the day it went out, and given as what the sound
menu's "Copy settings as JSON" copied: amount 0.15, length 0.9 s,
brightness 8100 Hz, starting after 20 ms, fading with distance as the
voice does (1). Beside the shared code's own numbers that is less of
it, shorter and a good deal brighter, and it no longer carries
further than the voice. It is `tune` in `src/87-sound.js`. The far
ear he left as it was. It is one sound for the whole place, the
terrace and the great hall alike. The radius is the twelve metres it
was given, which he thinks right "for now. We might tweak."

**The buttons.** Places and Full screen were buttons of words. They
are round pictures now, as in the street and Nerathis, drawn by
core's `wwwad-icons.js`; the words are still their names for a
screen reader.

## Figures of a visitor's own

Added on 28 December 2026, the first site to have them (milestone 9
in `world-wide-wad`'s design note, and its decision 33). Someone who
has joined in chooses a file in the You panel, or gives the address
of one; the palace's server checks it; everyone else who has joined
in sees them in it. All of that is wwwad-core's shared code
(`node_modules/wwwad-core/docs/AVATARS.md`). What is the palace's is
how such a figure is drawn.

**It was added by the site template's written steps** (its
`CHANGES.md`, the two entries of 28 December 2026), as the first
trial of them, in order, at wwwad-core `2c21414`. What they left out
is below.

**How a figure is drawn here** (`src/85-visitors.js`): a mesh of the
wearer's own, in the same kind of material as the linen coats
(`std`, as rough, in flat facets since its points move every frame),
under the same sun, darkened where the palace's shadow falls and
casting none, and left out of the lake's reflection as the palace's
own figures are. A patch of shade is painted at its feet, smaller
than a parasol's and under the figure's middle. The figure's colours,
size and shape are its owner's and are not touched.

**It has no parasol.** The parasol is what carries a visitor's chosen
colour here, so a wearer's colour shows only round their name. Put to
Giles as a question when this was built: whether a wearer should
keep a parasol over their figure.

**Seeing yourself.** With the You panel open, the visitor's own
figure stands in a frame beside the panel (above it on a phone held
upright), turning: the avatar they have chosen, or the palace's coat
under a parasol of the colour picked. It is drawn over everything,
walls included, as the template's is. The coat it is shown in is the
first of the seven linens; which linen others see a visitor in is
each page's own choice, by the order people arrived there.

**The frame is a gilt picture frame** (29 December 2026): a beaded
moulding with a boss at each corner, drawn as a small picture in
the style sheet (`.wwwad-self` in `src/page.html`) and stretched
round the square as a border, 20 pixels wide and narrower on a
phone. The shared code fits the figure to what the border leaves.
Giles's thought, after his first trial on the deployed site: a
frame in keeping with each place. **Inside it the scene is washed
out** by a sheet the colour of paper, half see-through, behind the
figure (`wash` in `src/85-visitors.js`, across the square the shared
code gives as `v.square`): his too, since with the frame alone it
"looks a bit artificial". Looked at on the terrace at a desktop's
size and a phone's, with the palace's own figure, the walker and the
cat; and a metre and a half from the great hall's wall, where the
picture is almost blank behind the figure.

**What the steps left out, and what was done about each:**

- *A site's own figure taller than two metres stood out of the
  frame.* The shared code took a site's figure to be no taller than
  a figure from a file may be. The palace's stands 2.4 m to the tip
  of its parasol, which is 1.6 m across: the parasol lay over the
  top of the frame, and on a phone ran off the top of the screen.
  Cured in wwwad-core: the frame takes in a site's own figure up to
  where its name goes (`headHeight`, 2.5 m here).
- *The test hook must dress the made-up visitors.* The palace's
  `dress` gives each visitor a coat, and its drawing reads it. The
  shared test's visitors have none, so `__dbg.drawVisitors` gives
  each one. The tool's own notes say so; the template's step does
  not.
- *This site builds once for all its tests*, where the template
  builds before each: `npm run test:avatar` by itself tests the page
  as last built (`npm run check` first).

**The view is from the wearer's eyes** (30 December 2026; the
project's design note, milestone 9, "Seeing from its eyes"). One line
in `src/85-visitors.js` hands what the shared code says the visitor
is seen as (`worn`) to the walking library's `setBody`. In the test
cat the view is from 0.35 m above the pavement and 0.28 m ahead of
her middle. In the palace's own figure it is from that figure's
eyes as it is drawn for this visitor: `EYES` in
`src/85-visitors.js`, which is 1.61 m, the middle of the figure's
head, times the size the shared code gives each visitor (from 9 per
cent shorter to 8 per cent taller, so from about 1.47 m to 1.74 m).
Until then every view was from 1.68 m, above the head's middle and
the same for a short figure as for a tall one, so that two people
talking each saw the other's gaze miss them (Giles, 30 December
2026: that is seen at once). A watcher, who has no figure, sees
from 1.61 m. The body that collides is the same 0.38 m either way. Looked at with a second visitor on the
terrace (looking up at them, and seen looking at them), straight
down at the pavement, nose to the terrace's balustrade, in the
loggia and on the water steps facing up: the view was whole each
time, though the camera here draws nothing nearer than a quarter of
a metre. **Not looked at:** the great stair, indoors beside
furniture, and anything on a phone. No person has tried it.

**Known against it, here:**

- *The frame was faint against the palace* as first deployed (28
  December 2026): a pale line one pixel wide over a pale, busy
  façade. Giles found it so. It is gilt now, above, and the shared
  frame is thicker for sites that dress none.
- Inside, the figure in the frame is as dark as the room is.
- At most 32 are drawn, and the visitor's own is last in the list:
  with 32 others in view of the server, it is not drawn.

## What has and has not been checked

- Since the move, in headless Chromium only (13 December 2026): the page
  loads at desktop and phone sizes with real input, says what is wrong
  when it cannot start, its walking routes end where they did, two
  browsers see and hear each other through core's server, and the three
  portals take their links.
- Before the move, built from `world-wide-wad`: Giles reported that the
  scene runs well on his phone, and has walked between the deployed
  sites, this one among them, from a desktop and a phone; friends have
  joined him there. That was a sanity check, not exhaustive.
- The route expectations in `test/walk.json` are a recording of what the
  scene did on 7 December 2026, and agree with the intent written in
  each route's label.
- Never measured: frame rate on any particular device.

- Deployed from this repository: Giles confirmed on 14 December 2026
  that he had swapped the services by `docs/DEPLOY.md` and tested it.
  What he looked at, and on which devices, is not recorded.
- The doors' pictures as files (17 December 2026), in headless Chromium
  only, at wwwad-core `d974173`. The whole suite passes, with two new
  specs for the doors and a new check, from the shared tools, that the
  place starts with every static file withheld. Pictures of the three
  doors and of the terrace from the source as it was and as it is are
  the same in every pixel (900 by 600). The street's door was looked
  at with its picture and without: without, it shows its mist and its
  lights and nothing else, and nothing in the page fails.
  wwwad-core's real server, run here, sent each picture as the file
  is. **Not
  checked:** the page opened from disk.
- The same, deployed (18 December 2026), with nginx sending the
  pictures: Giles reports that the site is right on a desktop and on a
  phone. From another machine, the public page is the one built from
  this repository and each picture comes as the file here, sent by
  nginx.
- Moved to wwwad-core `73d34c3` and wwwad-walk `787e097` (18 December
  2026), which change the test tools and nothing a visitor meets: a
  picture is taken with every fade run to its end, the quick page test
  checks each place's height against `place.json`, and a route's
  result has `y0`, the height it set off from. Every part of the suite
  passes. The presence test timed out once at signing in, on a machine
  busy with other work, and passed when run again by itself. The
  routes were recorded again for `y0`: 29 lines gained it, and one
  end point that came out a hundredth of a metre away was put back as
  it was. A door's picture was looked at: no boot log, no fade. Not
  deployed: the page built now differs from the one on the web only in
  comments and in what a function that tests call reports.

- The door to the Interstice (18 December 2026), in headless
  Chromium only, at wwwad-core `73d34c3`. The whole suite passes,
  with the door under its new name in the doors' two specs and in the
  shared portal test. All 29 walking routes pass as recorded; nothing
  was re-recorded. The door was looked at from the garden side, from
  the lake side, from across the quay, and without its picture (a
  plain sheet the colour of weak ink, with its lights); and the view
  from "Tempietto" and from where a visitor arrives.
  **Not checked:** the real way through, which needs this deployed; a
  phone in the hand.

- Voice chat and the pictures on the buttons (22 December 2026), in
  headless Chromium only: core's voice test passes here (two browsers,
  one with a sound file for a microphone: a voice gets from one page
  to the other, is played, and comes from the correct side); every other
  test still passes; the pictures the voice test takes were looked
  at, a desktop with the menu open and a phone. **Not checked:**
  anything by ear, a real microphone, a real phone. That needs the
  deployed site and two people.

- Figures of a visitor's own (28 December 2026), in headless
  Chromium only. Core's avatar test passes here, both parts: the
  drawing (four test figures on the terrace, standing, walking,
  running, and two drawn as the palace draws anyone), and the join
  against the real server and this `place.json` (someone comes in
  wearing a figure; a visitor puts one on through the You panel; the
  other is told). Its eight pictures were looked at: the figures
  stand in the sun before the loggia with shade at their feet; the
  row sits well in the panel; the chosen figure stands in its frame
  clear of the panel on a desktop and at a phone's width. Looked at
  besides, with the cure for a tall figure in place: the palace's
  own figure in the frame under a parasol of the colour picked, on a
  desktop, at a phone's width upright and on its side; and it and an
  avatar a metre and a half from the great hall's east wall, each
  drawn over the wall. Every other test still passes. **By a
  person:** Giles, on the deployed site on 29 December 2026, on a
  desktop and a folding phone, with a second visitor and the
  Blender figure among those worn (`docs/DEPLOY.md`, "What Giles
  found"). **Not checked:** the gilt frame, the wash, and the cures
  for what he found, by a person or on a real device; an iPhone;
  more than two people.

## Done since the move

1. This repository's build deployed in place of the one from
   `world-wide-wad` (confirmed 14 December 2026).
2. The palace removed from `world-wide-wad` (14 December 2026). The
   street's portal test there now uses a stand-in for this site: each
   side is tested alone.
3. The views through the doors moved out of the page into
   `static/pictures/` (17 December 2026): decision 30 in
   `world-wide-wad`'s design note. With it the site moved to
   wwwad-core `d974173`. Deployed on 18 December 2026 with nginx sending the pictures: Giles
   reports the site right on a desktop and on a phone, and from another
   machine the page and all three pictures are those of this
   repository (`docs/DEPLOY.md` has the record).
4. The tempietto's door given to the Interstice, where it had led to
   Hainmoor (18 December 2026): "The door to the Interstice", above.
5. Voice chat and the pictures on the buttons (22 December 2026):
   "Voice chat", above.
6. The walking hint lifted on a screen narrower than 700 px (22
   December 2026; `src/page.html`, `bottom: 126px`), where the chat's
   newest lines used to lie across it on a phone. Found by the agent
   that keeps Hainmoor, in that site, and the same in every site with
   the hint at the bottom; Giles thought it worth curing. Looked at in
   the voice test's phone picture: the hint is clear of the line
   "One other person is here." Deployed by Giles on 22 December 2026.
7. Moved to wwwad-core `2d7a06a` and wwwad-walk `d1e4746` (22
   December 2026), by the site template's entry for a copy that
   already has voice ("22 December 2026, later: the owner's mix" in
   its `CHANGES.md`). In that core a site can say how loud people's
   voices are for a visitor who has touched nothing (`mix`, given to
   `wwwadSound`; core's `docs/VOICE.md`, "How loud to make it: the
   mix"). **The palace gives none**: it has no sound of its own, and
   what Giles set by ear here was the reverb, which stays as `tune`
   in `src/87-sound.js`, written out by hand. If he tunes it again
   and gives what "Copy settings as JSON" copies, that goes in whole
   as both. Nothing in `src/` changed but one comment. The whole
   suite passes on the new pins, and the voice test now shows that
   voices are played at 100% of full to a visitor who has moved no
   slider. It also takes a picture of the phone with the sound menu
   open (`shots/voice_phone_menu.jpg`), which was looked at: **on a
   phone the open menu lies across most of the palace's name**,
   which sits under the buttons on a narrow screen, so that
   "Palazz" shows beside it. It was so before; the picture is new.
   Put to Giles, who chose to leave it as it is (22 December 2026).
   Deployed by Giles on 22 December 2026.
8. **A click on the view no longer takes hold of the mouse** (22
   December 2026, at Giles's word: "It's never helpful, I've only
   ever engaged it accidentally"). It was the walking library's
   doing: a plain click asked the browser for pointer lock, and the
   mouse then looked around with no button held until Escape. Now
   the mouse looks around only while a button is held. Moved to
   wwwad-walk `ebac33f` for it; core is as it was. The hint loses
   "(or click to hold the view)". In `src/`, two calls that let
   the mouse go, on leaving by a portal (`75-portal.js`) and on
   opening the chat (`85-visitors.js`), came out: nothing holds it.
   The whole suite passes on the new pin; the walking library's
   test of the published page now checks that a click does not take
   the mouse. Deployed by Giles on 22 December 2026, who looked at
   it there and found it right.
9. **Moved to wwwad-core `39b4d7e` for a fault in voice** (23
   December 2026): someone who turned their microphone off and on again was not
   heard again by anyone who had heard them before, until some
   twenty-two minutes after they first turned it on. Found on 23
   December 2026 by a new test in core, of four people speaking at
   once, and cured there in one line of the shared voice code
   (core's `client/wwwad-voice.js`, `play()`). Nothing in
   `src/` changed, and nothing but that is different for a
   visitor. The whole suite passes on the new pin with no test
   changed. No test here has a microphone turned off and on with a
   listener by: that is core's, where the fault was seen and then
   seen gone. Deployed by Giles on 23 December 2026, who checked it
   there and found it working.
10. **Figures of a visitor's own** (28 December 2026): "Figures of a
    visitor's own", above. The first site to take them, by the site
    template's steps. Moved to wwwad-core `e6f24ec` for it, which
    also brings voices that a site may muffle by walls and floors
    (26 December 2026; core's `docs/VOICE.md`, "What lies between
    two people"). **The palace does not use that**: a voice in the
    great hall is heard on the terrace as before, and whether it
    should not be is Giles's to say. Deployed by Giles on 29
    December 2026 and tried by him: `docs/DEPLOY.md`, "What Giles
    found".
11. **What he found, cured** (29 December 2026): moved to wwwad-core
    `2aed125`, where a lost connection no longer shuts the You panel
    and the box for joining in says what will be worn; and, here, a
    gilt frame round the visitor's own figure with the scene inside
    it washed out ("Figures of a visitor's own", "Seeing yourself").
    The whole suite passes on the new pin. Deployed that evening
    and tried by him: `docs/DEPLOY.md`, "What Giles found".
12. **His second trial, and joining in with an avatar** (29
    December 2026): moved to wwwad-core `309d048` for two faults on
    a phone (the box for an address shutting, the keyboard over the
    frame), and then to `081245f`, where the box for joining in is
    the You panel, gilt frame and all (the project's decision 34).
    Nothing of the palace's own changed for either: its drawing was
    already handed the visitor's own figure whenever the shared
    code had one, joined in or not. Looked at in pictures of the
    two boxes side by side, on a desktop and at a phone's width.
    Deployed by Giles that evening and tried, on a desktop and a
    phone: `docs/DEPLOY.md`, "What Giles found".
13. **The arrow keys look** (29 December 2026): moved to wwwad-walk
    `a6aa1fd`, where W, A, S and D walk and the four arrow keys
    look, as dragging does. The up and down arrows walked until
    then; a visitor asked, and Giles agreed. Nothing in `src/`
    changed; the hint reads "W A S D to walk, arrows or drag to
    look". The whole suite passes on the new pin with no test
    changed. Deployed by Giles, who reported on 30 December 2026
    that he had tried it there and found all of it right.
14. **The view from an avatar's eyes, and the microphone kept
    across a change** (30 December 2026): moved to wwwad-core
    `6f94661` and wwwad-walk `59b59ac`. Both were found by Giles
    in a long talk by voice on the 29th, some of it here: in the
    cat he saw from a person's height, and putting it on turned
    his microphone off. "Figures of a visitor's own" has the
    first ("The view is from the wearer's eyes"), which is one
    line in `src/85-visitors.js`; the second is core's alone. The
    whole suite passes on the new pins with no test changed, and
    the avatar test has a new check and a new picture,
    `shots/avatars_from_its_eyes.jpg`. Deployed by Giles on 30
    December 2026 with 15, and tried by him on a desktop and a
    phone with a second visitor: right, but for what 16 has.
15. **The view is at the eyes of the visitor's own figure, at the
    size it is drawn for them** (30 December 2026): moved to
    wwwad-core `01b5c9c`, which tells a site how its own figure is
    drawn for its visitor. "Figures of a visitor's own", "The view
    is from the wearer's eyes", has it: `EYES`, 1.61 m, in
    `src/85-visitors.js`, used for the view a page begins with and
    in the `worn` line. Every view is a little lower than it was
    (it was 1.68 m), and differs from one visitor to the next as
    their figures do. The figure in the You panel's frame is the
    size and the coat the others see, where it was the middle size
    in one coat for everybody. The whole suite passes with no test
    changed; the avatar test has a check of it. Deployed and
    tried by Giles with 14, on 30 December 2026: two in the
    palace's own figures look at each other as they should, the
    view moves with a change of colour, and the frame shows the
    coat the other sees. **Found by him:** the cat does not tilt
    its head, so which way its wearer looks cannot be seen (to be
    talked through; `world-wide-wad`'s design note, "Open
    questions for Giles"); and what 16 cures.
16. **Nothing nearer than 0.1 m is cut from the view, where it was
    0.25 m** (30 December 2026). Giles, in the cat, in the great
    hall at -10.9, -26.6 and looking at 54 degrees: "I could see
    through the wall." Stood there again in a headless browser:
    the eye is 0.17 m from the base of a pilaster, which stands
    0.2 m out from the wall and stops nobody, and the camera drew
    nothing nearer than 0.25 m, so the base was cut open and its
    inside shown. (The walking library held the eye back from the
    wall as it should: 0.37 m.) At a person's height the same
    could be had of a pilaster's shaft, 0.13 m out, by looking
    along the wall, and always could; a cat's eye is beside the
    deeper base. The cure is the one number, in `src/00-core.js`:
    0.1 m, as the site template has it, which is under the 0.17 m
    in any window up to two and a third times as wide as high.
    The cost would be in what is far off, since the camera sees
    to 18 km and a nearer limit tells far things apart less
    well. Looked for across the lake from the quay with the limit
    at 0.25 m, 0.1 m and 0.002 m: the first two are alike, and
    only the last shows the far shore breaking up. That is one
    software renderer; **a real screen has not been looked at
    for it**. The whole suite passes with no test changed, and
    the cat stood at that spot again sees the base whole, level,
    looking up and along the wall. No test guards it: the next
    one to move that number has only the comment beside it.
    Deployed by Giles the same day: the hall is right, "but
    there is a bit of flicker on the houses on the other side of
    the lake when we move". 17 is for that.
17. **The houses across the lake are drawn a few steps of depth
    nearer than they are** (30 December 2026), so that the
    hillside they stand in cannot eat them. Looked at through a
    long lens from the quay, three villages from 2.2 km to 3.4 km
    off: at 0.25 m some houses were already down to a roof or a
    corner, at 0.1 m more of them, and which piece showed changed
    as the camera moved, which is the flicker. The camera cannot
    tell a wall from the slope a few metres behind it at that
    range. With the houses' material given `polygonOffset` (-1,
    -6: `buildVillages` in `src/40-terrain.js`) every house is
    whole in five villages from 0.9 km to 4.8 km, at two places
    of the camera each, which is better than it was before 16.
    In the nearest the trees in front of the houses still hide
    them. What it costs: a house less than some tens of metres
    behind a ridge, kilometres off, would show through it; none
    was seen. Giles's two ways out were the old 0.25 m with
    something solid round each moulding, or putting up with the
    flicker; this is a third, and keeps 16. Where two far houses
    stand in each other they may still trade faces; not seen in
    stills. **Not looked at on a real screen**, which is where
    he saw the flicker. The whole suite passes with no test
    changed. Deployed by Giles the same day, and the houses hold
    still. **Left, and queued by him:** "a tiny amount of
    flicker, around the shoreline". Not looked into; a guess is
    the far land against the water where the two meet, which the
    houses' cure does nothing for. **Not seen from his phone**
    (Giles, 31 December 2026, once the far shore had a stop of a
    tour, `?tour=palace.shore`, which brings it three times
    nearer): "it's not visible from my phone". He first saw it on
    a desktop; whether it is still there on one has not been
    looked at since.
18. **Moved to wwwad-core `55b4e5f`: the site may be opened to
    everyone** (30 December 2026). Giles means to write about the
    project in public, so a list of friends will no longer do: core
    lets a site keep a list of those kept out in its place, with
    anyone else who signs in with Google let in (decision 21's
    addendum in `world-wide-wad`'s design note). Which list a site
    has is a line of its settings on the machine, so nothing here
    says: `docs/DEPLOY.md` has the two commands, to be run after the
    update. For a visitor the one difference before then is the
    wording when an account is turned away. The server's log now has
    the address beside the name on each arrival. Here a stranger
    may also send a figure of their own to be checked, as a
    friend may. Nothing in `src/` changed, and the whole suite
    passes on the new pin with no test changed. Deployed by
    Giles on 30 December 2026 and opened that day, with the list
    of those kept out empty. Tried by him with the real Google:
    an account that was on no list signed in and joined; an
    address put in the list was turned away; and the log gave the
    address behind a name. **The site is open to anyone with a
    Google account.**
19. **Moved to wwwad-core `0ff39b7`: a "Privacy" link** (30
    December 2026). With the site open to strangers, its server's log
    holds their email addresses, and nothing on the site said so.
    Giles wrote a privacy page for the seven sites he runs
    (`https://wwwad.gpjt.dev/privacy.html`, from `gpjt/wwwad.gpjt.dev`),
    and core's visitors code now takes a page's address and shows a
    "Privacy" link last in the row of buttons at the foot of the
    page: one line where this site calls `wwwadVisitors`. A
    watcher sees it beside "Sign in with Google"; someone who has
    joined in sees it after Chat, the count of watchers and You
    (Giles, that evening: people expect to find a thing in the
    same place, so it does not go when they join in, as it did at
    first, nor move into the You panel). Looked at in pictures at
    a phone's width and a desktop's, as a watcher and as someone
    joined in with one watcher there: in the site's own panel
    colours, and the four fit one row at 390 pixels. The whole
    suite passes with no test changed. **That page says what this site
    keeps, logs and sends: a change here to any of it is a change
    there** (core's `docs/PRIVACY.md` has the shared part). This
    site's own share of it: it fetches three.js from jsDelivr and
    its fonts from Google, and it takes figures of a visitor's
    own. What a bot let in here does with what it is sent is that
    bot's own, and the page names each. Deployed by
    Giles on 31 December 2026 and tried on a desktop and a phone:
    right.
20. **A head that tips with its visitor's view, and a face to
    show it** (31 December 2026). Giles, after the street: every
    site should show which way someone looks up or down. The page
    told the shared code which way a visitor faced and no more; it
    now sends the look up and down too (the fifth number of `me`
    in `src/85-visitors.js`; the protocol always carried it, so
    nothing changed on the server). The figure's head was a plain
    ball with a cap of hair, part of the one mesh, and had no
    front to tip. It is now a mesh of its own (`heads`), tipped
    about the neck as far as its visitor looks, up to 34 degrees
    either way, with: **dark glasses**, two lenses, a bridge and
    an arm to each ear, the palace's answer to the street's visor
    and at the height the view is from; a small nose; and the
    hair moved over the crown and down the back, so that from the
    side the line between face and hair tips too. A straw hat was
    thought of and left: the parasol's stick is 3.5 cm from the
    head, and a brim wide enough to read would cut it. The head
    takes the coat's tint as it did when it was part of the
    figure. The visitor's own figure in the You panel's frame has
    the head too. Looked at in pictures from the side and from
    three-quarters in front, at five angles, after a first try
    whose glasses were one black band (a censor's bar) and whose
    nose was a spike. `test/gaze.cjs` is new, two visitors: the
    second page is told, tips the head as far about a neck that
    stays put, and stops at the limit; it leaves three pictures
    in `shots/`. Giles, shown the pictures: "loving the mafia
    vibe from the palazzo figures". Deployed by him on 31 December
    2026 and tried: right.
21. **Moved to wwwad-core `be1f55b`: an avatar's head tips too** (31
    December 2026). What Giles found here on the 30th, wearing the
    test cat: her head did not tilt, so nobody could see where she
    looked. The shared code now tips the head of a figure of a
    visitor's own by its wearer's look, 34 degrees at most, the
    head being the bone its file's `eyes` hang from (core's
    `docs/AVATARS.md`, "A head that tips"). Nothing in this
    site's own files changed but the pin: the points it draws
    come to it already tipped. Both halves of core changed, the
    server's reader and the page, so it goes out by the whole
    update with a restart. Looked at before the pin, with that
    core copied in by hand: a second visitor, a metre and a half
    to the cat's side, sees her lift her nose when her wearer
    looks up and drop it when they look down. `npm test` passes
    on the pin. **A browser that fetched a figure before this
    keeps the old form for a year**, and there the figure does
    not tip: a private window shows it, or clearing this site's
    cached files. **Deployed by Giles on 31 December 2026 and
    tried with the cat**, on a desktop and a phone: her head
    tips up and down and stops where a neck would, the palace's
    own figures tip as before, and she stays tipped as she
    walks ("modulo that a cat actually looking at you is
    un-catty in various ways"). **Found beside it, and not
    new**: he opened the You panel and saw the cat's belly. The
    figure in the frame is stood along the line the visitor is
    looking, and upright, so someone looking up sees it from
    below; and a cat's wearer is mostly looking up, at people.
    It is the shared code's, and any figure does it. **Cured
    for a figure from a file** (wwwad-core `407838b`, the same
    day, at his word): the shared code turns the framed figure
    to stand square to the visitor's line of sight, so it is
    seen level whichever way they look. Nothing here changed
    but the pin, and only the page's code differs, so it goes
    out without a restart. `npm run test:avatar` checks it and
    its picture was looked at: the view tipped up thirty
    degrees, and the cat in the frame seen from the side. The
    palace's own figure in the frame is not turned yet: that
    waits for the frame in every site. Deployed by Giles on 31
    December 2026 and tried: "All works well!" **Seen by him
    then, and logged to be fixed soon**: panning the view with
    the panel open, the pale sheet behind the framed figure
    lags and judders behind the gilt frame. Not looked into.

22. **Tours for Giles to look at, and wwwad-core `0c841be`** (31
    December 2026). The palace is the first of the project's older
    sites to take the site template's tours (its `CHANGES.md`, "31
    December 2026, last"), as a trial of those steps on a site
    whose files are not the template's. `?tour=palace` after the
    address opens the page alone, with no connection for presence,
    chat or voice, at the first of four views, and a bar steps
    through them: on arriving on the terrace
    (`?tour=palace.terrace`), the far shore brought three times
    nearer (`?tour=palace.shore`, where the little flicker at the
    houses' waterline is, still queued), the great hall
    (`?tour=palace.hall`) and the Interstice's door
    (`?tour=palace.tempietto`). `src/82-tour.js` is the
    template's file with the palace's stops; `CLAUDE.md` has the
    rule and the section, "Showing the owner". The pin brings only
    the shot tool, which now counts an error on the page's console
    as a problem: none of the palace's shots has one. `npm test`
    passes (exit 0), `npm run test:tour` among it: the bar, the
    stops, the zoom, the address kept, a named shot moving the
    bar, and at a phone's shape the far shore's other framing and
    a bar that fits. The eight pictures were looked at. **What
    the steps had left out** went back into the template: the
    tour's file must come before the one that starts the visitors
    code; the bar's colours go by the page's own names; and
    `npm run shot` does not build the page here. **Seen in the
    phone's picture of the tempietto, not new, and queued by
    Giles that day**: the words that name a door ("To the
    Interstice", and where it leads) lie over the palace's name
    at the top of a narrow screen. Only the page changes, so it
    goes out without a restart. **Deployed by Giles on 31
    December 2026**, who reports that the tour works on the live
    site. **The tour's tests open a real address since 1 January
    2027**, by the template's entry of that day: they opened the
    tour by a test setting that stood in for the address, which
    would have passed with the address broken (found by Vaporum
    Base's agent in its own site). The setting is gone from
    `src/82-tour.js`; the specs give the shot tool an `address`,
    and one walks away from the far shore, loads the page again
    and finds itself back at that stop, brought as near, with the
    rest of the address kept. Nothing a visitor meets changed by
    that. `npm run test:tour` passes (17 and 2 checks). It came
    with `wwwad-core` `e7389ac`, whose shot tool opens a page at
    an address and loads it again.
23. **Moved to wwwad-walk `6ef3ccb`: a touch numbered below zero**
    (1 January 2027). The walking library kept the browser's
    number for the touch on the joystick, and for the one that
    looks, and took a number below zero as no touch at all. An
    iPhone's numbers are reported to be large and sometimes
    negative, and there a second thumb on one side took over from
    the first. Found by reading, after two visitors could not swim
    in Nerathis on their iPhones on 31 December 2026: that place's
    own code asked the same question where it stopped them
    moving, and its cure was confirmed on one of the phones.
    Nobody has reported the fault in the palace. Nothing in
    `src/` changed for it. `npm run test:page` has the check, in
    the walking library's tool. The whole suite passes (exit 0) on
    both pins.
24. **Moved to wwwad-core `47b8c79`: one site's browser tests at
    a time** (1 January 2027). A test tool alone: the first
    browser a test process starts waits for its turn on the
    machine, so that this site's tests and another's, started by
    agents that know nothing of each other, do not run together
    (core's `docs/TESTING.md`, "The tools"). Nothing a visitor
    meets changed, and nothing is to be deployed for it.
    `npm run test:tour` passes on the pin.
25. **The build checks what it is built from** (1 January 2027).
    On the deployed machine this site's server was found with no
    program on disk to start from (`docs/DEPLOY.md`, "Left with no
    `.venv`"): updates that moved a pin had been put out as if
    only the page had changed, with an `npm ci` and no `uv sync`
    or restart after it. Two blocks in `build.mjs`, taken from
    Amagasa Street, whose new keeper found the fault and built
    them: before anything is written, the build compares each
    dependency that `package.json` pins to a commit with what npm
    says it installed, and refuses if they differ; and after
    building it prints a `NOTE` if the server has no `.venv`. It
    does not fail for that, since a fresh copy on a developer's
    machine has none until `npm run serve` or a test makes one.
    Tried by hand here in four cases: as it stands (built, the
    same page byte for byte as without the blocks); a pin changed
    in `package.json` (refused, nothing written); the `.venv`
    moved aside (built, with the `NOTE`); npm's record moved aside
    (refused). No test in the suite does any of it. Run on the
    deployed machine that night, by the short update after the
    cure: no refusal and no `NOTE` (Giles: "no errors").
    A fifth case was missed, and found by Tallowwick's keeper on 2
    January 2027: with nothing installed at all, the build stopped
    with Node's own error before the check ran, because the shared
    code was loaded by an `import` at the top of the file. That line
    is now under the check. Tried here that day: the page is the same
    byte for byte, and `build.mjs` with `package.json` alone in an
    empty folder names each pin and says to run `npm ci`.
26. **Moved to wwwad-core `c8f8e23`: the voice numbers are the
    owner's "Tuning"** (2 January 2027). The sound menu's
    "Advanced" section, which every denizen had, is now "Tuning"
    and is shown only when the page's address has `?sound=tune`:
    the voice code's numbers, "Reset tuning", "Copy settings as
    JSON" and the line about the nearest voice. They are how
    Giles set the palace's echo by ear, and no preference of a
    visitor's. No browser remembers those numbers now, and what
    one held is dropped when it next loads the page; the
    loudspeaker and the two sliders are remembered as before.
    Signing in comes back to the plain address, so he signs in
    and joins in first and then opens that one. The palace is
    the first site to take it. Nothing in `src/` changed but a
    comment: the palace's own numbers are given in
    `src/87-sound.js` as they were. The whole suite passes (exit
    0) on the pin; none of the palace's tests opens that section,
    which core's own tests do. Not looked at here: the palace's
    menu at that address, which needs someone joined in.
    **Deployed and tried by Giles the same day**: the plain
    address has no such section, the address with `?sound=tune`
    has it, a number moved there changes what is heard, and it
    is back at the palace's own when the page is loaded again.
27. **Moved to wwwad-core `3cdfbf0`: a page closes its own
    connection as it is left** (2 January 2027). Giles found a
    visitor left standing in the Interstice and in Tallowwick
    after loading the page again, and then here: joined in,
    not having moved, he changed the address to end
    `?sound=tune`, and the visitor he had been was still in the
    place. In the Interstice such a one stood where he had
    walked to, so it was the page he had left, and it was
    there for minutes. The server drops a connection that has
    gone silent within a minute (tried in core), so the browser
    was still answering for the old page. Why it does was not
    found; a page kept whole for the Back button would fit a
    changed address, and nothing yet fits the one a reload
    that skips the cache left. Core's page now closes its
    connection itself when it is left, opens it again if the
    browser kept the page and shows it again, and opens none
    while the browser is only loading it ahead of being asked
    for. The project's design note has all that was tried.
    Nothing in `src/` changed. The pin also brings the tests'
    turns in fair order (core `3b745ca`). The palace is the
    first site to take it, as the place to see whether it is
    the cure: the tests' browser never showed the fault, so no
    test here can say.
