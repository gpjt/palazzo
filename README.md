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
Hainmoor and Nerathis, and each of those has a portal here. See
`docs/DESIGN.md`; `docs/DEPLOY.md` is how this repository's build took
the old one's place on the server, which Giles confirmed done on 14
December 2026; the copy in `world-wide-wad` has since been removed.

## Commands

```
npm install
npx playwright install chromium     # once, for the tests; or set CHROME_PATH
npm run check                       # build + syntax check
npm run smoke                       # check, then one quick headless look at the page
npm test                            # check, then every test (about five minutes)
npm run serve                       # build, then serve it on http://127.0.0.1:8766/
```

`npm install` fetches wwwad-core and wwwad-walk from GitHub. The server
(in wwwad-core) needs `uv` (https://docs.astral.sh/uv/). After a
`git pull` that changes `package.json`, run `npm install` before
building.

`npm run build` writes the portals for sites on ports of this machine
(the street on 8765, the moor on 8767, Nerathis on 8768);
`WWWAD_SITES=deploy/sites.json npm run build` writes the deployed
addresses. The page is built to `dist/index.html`, one file that works
alone: opened with no server it is the same place, empty of other people.

## Licence

Apache 2.0; see `LICENSE`.
