# Deploying the Palazzo Lariano

How this repository's build takes over `palazzo.gpjt.dev` from the one
that has run there since 10 December 2026, built from the
`world-wide-wad` repository.

Status: **carried out by Giles**, who confirmed on 14 December 2026 that
the palace was deployed this way and tested OK. Which of the checks he
ran is not recorded. What the steps rested on when written (13
December): the same steps, with the moor's names, were carried out by
Giles for Hainmoor (`docs/DEPLOY.md` in that repository; reported done
on 13 December 2026), and worked. Step 1 here (install, build, the
server's start command) was rehearsed on a developer's machine from a
fresh clone, with no GitHub key and no sign-in settings. The shape of
the whole thing, and what each nginx must do, are in `docs/DEPLOY.md` of
`world-wide-wad`.

## What changes and what does not

- **Changes:** the palace gets a folder of its own on the VM
  (`/opt/palazzo`) and a service of its own (`palazzo.service`), in
  place of the instance `wwwad@palazzo` that runs from `/opt/wwwad`. Its
  server becomes `wwwad-core`'s, fetched by `npm ci` into `node_modules`.
- **Does not change:** the name, the port (8766), nginx on the VM, the
  front nginx, the certificate, Google's redirect addresses, and the
  settings file `/etc/wwwad/palazzo.env`, which the new service reads as
  the old one did. The session secret and the place's name are the same,
  so people who are signed in stay signed in (read in core's `auth.py`:
  the cookie's name and signature depend on those two and nothing else).
- **For visitors:** the place is the same. Everyone at the palace is
  dropped for a few seconds at the swap; pages reconnect by themselves
  and denizens rejoin without being asked.

## The swap

1. **The code, the page and the server.** On the VM:

   ```
   sudo git clone https://github.com/gpjt/palazzo.git /opt/palazzo
   sudo chown -R wwwad:wwwad /opt/palazzo
   ```

   Then as `wwwad`:

   ```
   sudo -u wwwad -H bash
   cd /opt/palazzo
   npm ci --omit=dev
   WWWAD_SITES=deploy/sites.json npm run build
   uv sync --project node_modules/wwwad-core/server --no-dev
   exit
   ```

   `npm ci` fetches `wwwad-core` and `wwwad-walk` from GitHub at the
   commits `package.json` names; both are public and no key is needed.
   (`.npmrc` here sets `allow-git=all`, which npm 12 needs before it will
   fetch a git dependency.) `WWWAD_SITES=deploy/sites.json` makes the
   portals lead to the real addresses. Nothing so far has touched the
   running site.

2. **The service.** As yourself:

   ```
   sudo cp /opt/palazzo/deploy/palazzo.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl disable --now wwwad@palazzo
   sudo systemctl enable --now palazzo
   sudo journalctl -u palazzo -n 20
   ```

   The two cannot run at once: they want the same port. The log should
   say `The Palazzo: listening on http://127.0.0.1:8766/` and should not
   carry the warning that no sign-in is set up.

That is all: nginx already passes `palazzo.gpjt.dev` to port 8766.

## Checking it

From anywhere:

```
curl -s -o /dev/null -D - https://palazzo.gpjt.dev/ | head -5          # 200, text/html
curl -s https://palazzo.gpjt.dev/ | grep -c 'wwwad-core'               # not 0: this repository's build (the old page does not name that repository)
curl -s -o /dev/null -D - https://palazzo.gpjt.dev/auth/google/login | grep -i '^location'    # accounts.google.com, with redirect_uri=https%3A%2F%2Fpalazzo...
```

Then in a browser:

1. The page loads and you are walking on the palace's terrace. If you were signed in
   and had joined in before, you are a denizen again without being asked.
2. See yourself from a second browser; say something.
3. Walk through each of the three portals (Places has an entry by each:
   "Amagasa door", "Hainmoor door", "Nerathis door"), and come back
   through the portal that leads back from each site.
4. On a phone: walk, look, and open the chat.

## Going back

This worked only until `/opt/wwwad` was next updated: the palace was
taken out of `world-wide-wad` on 14 December 2026, and a `git pull`
there removes the old build's files. Until then:

```
sudo systemctl disable --now palazzo
sudo systemctl enable --now wwwad@palazzo
```

After it, going back means an earlier commit of this repository
("Updating", below, with `git checkout <commit>` in place of `git pull`).

## Afterwards, in `/opt/wwwad`

Two things to know when updating the street there:

- `sudo systemctl restart 'wwwad@*'` restarts only the instances that
  are running, so it leaves the palace alone. Do not `enable` or `start`
  `wwwad@palazzo` again: it would fail to start, the port being taken.
- The other sites' portals to the palace are links to
  `palazzo.gpjt.dev` and need nothing done.

## Updating

As `wwwad`, in `/opt/palazzo`:

```
git pull
npm ci --omit=dev
WWWAD_SITES=deploy/sites.json npm run build
uv sync --project node_modules/wwwad-core/server --no-dev
```

then:

```
sudo systemctl restart palazzo
```

`npm ci` empties `node_modules` and fills it again, which takes the
server's `.venv` with it; that is why `uv sync` is run every time, and
why the service is restarted afterwards. When only this site's own page
has changed (`package.json` and `place.json` untouched), `git pull` and
the build line are enough, with no restart: the server reads the page
from disk for each request.
