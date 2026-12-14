# Palazzo Lariano

An idealised palace on an imagined lake, in daylight. A forecourt on the
landward side; a central block with a great hall and a loggia, and two
wings; a terrace over the lake; a double stair down to a parterre with a
fountain; a quay with steps into the water; and a tempietto along the
shore. Other visitors are figures in long linen coats, each under a
parasol of their own colour.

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
  archway under the stair landing, to Hainmoor in the middle of the
  tempietto, to Nerathis at the foot of the quay's water steps. Their
  looks (one door shader, coloured for each), the links they follow
  (`PORTALS`), and the label that names the destination
- `80-plants.js` instanced plants
- `85-visitors.js` how other people look, and what core's visitors code
  needs to know about the palace
- `90-player.js` the places, what wwwad-walk needs to know about the
  palace (its ground rule), then the frame loop, the resolution tuner,
  start-up and the tests' hooks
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
- **The portal pictures are renderings of the other sites' scenes**
  (`build.mjs` says where each comes from and how it is remade). The
  picture of the palace that other sites show is made here, with the
  overview camera (`walker.mode === 'intro'`), which nobody reaches by
  walking.
- **A portal names the place it leads back to** (`back` in `PORTALS`),
  and each other site's portal here asks for that place by name
  (`#arrive=amagasa-door`, `#arrive=hainmoor-door`,
  `#arrive=nerathis-door`). Those three places are left out of the
  Places menu (`OFF_MENU` in `src/90-player.js`), so that the doors are
  found by walking: decision 25 in `world-wide-wad`'s design note, 14
  December 2026. Renaming one of those three places breaks
  the way in from another site, which no test here can see.
- Plants are placed from seeded random streams. Changing a seed or a
  count moves things, so run `npm run test:walk` afterwards.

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

## Done since the move

1. This repository's build deployed in place of the one from
   `world-wide-wad` (confirmed 14 December 2026).
2. The palace removed from `world-wide-wad` (14 December 2026). The
   street's portal test there now uses a stand-in for this site: each
   side is tested alone.
