# Palazzo Lariano

An idealised lakeside palace in daylight: a terrace and a great hall, a
double stair down to a fountain garden, a quay on the lake and a
tempietto on the shore. It is a World-wide WAD site: an ordinary web page
that draws its own 3D scene, with a shared protocol for seeing other
visitors, and portals that are plain links. It is built on
[wwwad-core](https://github.com/gpjt/wwwad-core) (presence, chat, portal
links, the server) and [wwwad-walk](https://github.com/gpjt/wwwad-walk)
(walking).

## Status

The first of the project's scenes, written in a chat session and
published as a single page before the `world-wide-wad` repository
existed; it was then kept in that repository and deployed from there at
`palazzo.gpjt.dev` on 10 December 2026. On 13 December 2026 it was moved
here, with its history, and rebuilt on wwwad-core and wwwad-walk; the
place itself is unchanged. Three portals lead out, to Amagasa Street,
Nerathis and the Interstice, the tower with a door to every site, and
each of those has a portal here; so has Hainmoor, which is now reached
through the Interstice. Since then it has gained voice chat, with
controls for the place's own sound (22 December); figures of a
visitor's own, from a file (milestone 9, 28 December: the one site
that takes them so far); sign-in for anyone with a Google account
and a link to a privacy page (30 December); and tours, links that
open the page alone at a view (`?tour=palace`, 31 December). See
`docs/DESIGN.md`; `docs/DEPLOY.md` is how it is
deployed, at `palazzo.gpjt.dev`.

## Commands

```
npm install
npx playwright install chromium     # once, for the tests; or set CHROME_PATH
npm run check                       # build + syntax check
npm run smoke                       # check, then one quick headless look at the page
npm test                            # check, then every test (some minutes; longer if another site's tests are running)
npm run test:tour                   # one part of it: the tours
npm run shot -- '<spec>'            # a picture, to be looked at
npm run serve                       # build, then serve it on http://127.0.0.1:8766/
```

`npm install` fetches wwwad-core and wwwad-walk from GitHub. The server
(in wwwad-core) needs `uv` (https://docs.astral.sh/uv/). After a
`git pull` that changes `package.json`, run `npm install` before
building.

The portals lead to the other sites' real addresses, which are written
in the source as a link's is in a page; so do those of a page built on
a developer's machine. The page is built to `dist/index.html`, one file. Beside
it go three pictures, the views through the doors (`static/pictures/`,
which `place.json` lists): the page asks for them once it has started,
and a door whose picture does not come shows only mist. With the server
unreachable it is the same place, empty of other people.

## Licence

Apache 2.0; see `LICENSE`.
