# Deploying the Palazzo Lariano

How the palace is put on the internet as `palazzo.gpjt.dev`. The general
account is `docs/DEPLOY.md` in `wwwad-core` (after `npm install`, in
`node_modules/wwwad-core/`): what a deployed site is, what the web
server in front must do, and how to set a machine up. This note is those
steps with this site's names.

Status: deployed. It has been at this address since 10 December 2026, at first built from
the `world-wide-wad` repository, where the project began. This
repository's build took over by 14 December 2026, when Giles confirmed
that he had carried out the swap by an earlier form of this note and
tested it. Which checks he ran is not recorded.

The note was rewritten on 14 December 2026 as how the site is deployed,
not how it was moved. **In this form it has not been followed from
nothing.** Its commands are the ones that were run. Step 4 is new: until
that day the machine's nginx had every site in one file, kept in
`world-wide-wad`. Giles installed this site's file and switched nginx to
include it the same day, and reports that it went smoothly.

## What it is

| | |
|---|---|
| Address | `https://palazzo.gpjt.dev` |
| Folder | `/opt/palazzo` |
| Service | `palazzo`, from `deploy/palazzo.service` |
| Port | 8766, on `127.0.0.1` |
| Settings | `/etc/wwwad/palazzo.env` |
| nginx | `/etc/nginx/wwwad/palazzo.conf`, from `deploy/nginx.conf` |
| Bots | let in by the list in `/etc/wwwad/palazzo-bots.txt`, once `WWWAD_ALLOWED_BOTS` in the settings names it (see "Bots") |

It runs as the user `wwwad`. Its server is `wwwad-core`'s, which
`npm ci` fetches at the commit `package.json` names.

## Installing

On a machine set up as core's guide says ("Setting up the machine,
once").

1. **The code, the page and the server.**

   ```
   sudo git clone https://github.com/gpjt/palazzo.git /opt/palazzo
   sudo chown -R wwwad:wwwad /opt/palazzo
   ```

   Then as `wwwad`:

   ```
   sudo -u wwwad -H bash
   cd /opt/palazzo
   npm ci --omit=dev
   npm run build
   uv sync --project node_modules/wwwad-core/server --no-dev
   exit
   ```

   (`.npmrc` here sets `allow-git=all`, which npm 12 needs before it
   will fetch a git dependency.)

2. **Settings.** `/etc/wwwad/palazzo.env`:

   ```
   PORT=8766
   WWWAD_PUBLIC_URL=https://palazzo.gpjt.dev
   WWWAD_GOOGLE_CLIENT_ID=...
   WWWAD_GOOGLE_CLIENT_SECRET=...
   WWWAD_SESSION_SECRET=...
   WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt
   ```

   What the last four are, and where they come from, is in core's
   `docs/SIGN-IN-SETUP.md`. The file is never put in a repository.

   ```
   sudo chown root:wwwad /etc/wwwad/palazzo.env
   sudo chmod 640 /etc/wwwad/palazzo.env
   ```

3. **The service.**

   ```
   sudo cp /opt/palazzo/deploy/palazzo.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now palazzo
   sudo journalctl -u palazzo -n 20
   ```

   The log should say `listening on http://127.0.0.1:8766/` and should
   not carry the warning that no sign-in is set up.

4. **nginx.**

   ```
   sudo cp /opt/palazzo/deploy/nginx.conf /etc/nginx/wwwad/palazzo.conf
   sudo nginx -t && sudo systemctl reload nginx
   ```

5. **Outside this machine.** The name `palazzo.gpjt.dev` must reach it over
   `https`, and the Google client whose keys are in the settings file
   must list this redirect address:

   ```
   https://palazzo.gpjt.dev/auth/google/callback
   ```

## Bots

The palace's server lets in the bots listed in
`/etc/wwwad/palazzo-bots.txt`, one `Name: key` line each
(wwwad-core's `docs/BOTS.md`), once `WWWAD_ALLOWED_BOTS` in the settings
file names it; the server rereads the list when it changes. That file
is all this site has to do with a bot. A bot's code, service and deploy
steps are in its own repository, which also says how to add its line
here.

To make the list and name it in the settings (not yet done on Giles's
machine when this was written, 15 December 2026):

```
sudo touch /etc/wwwad/palazzo-bots.txt
sudo chown root:wwwad /etc/wwwad/palazzo-bots.txt
sudo chmod 640 /etc/wwwad/palazzo-bots.txt
echo "WWWAD_ALLOWED_BOTS=/etc/wwwad/palazzo-bots.txt" | sudo tee -a /etc/wwwad/palazzo.env > /dev/null
sudo systemctl restart palazzo
```

## Checking it

From anywhere:

```
curl -s -o /dev/null -D - https://palazzo.gpjt.dev/ | head -5          # 200, text/html
curl -s -o /dev/null -D - https://palazzo.gpjt.dev/auth/google/login | grep -i '^location'    # accounts.google.com, with redirect_uri=https%3A%2F%2Fpalazzo...
```

Then in a browser:

1. The page loads and you are walking on the palace's terrace. If you were signed in
   and had joined in before, you are a denizen again without being asked.
2. See yourself from a second browser; say something.
3. Walk through each of the three portals, and come back through the
   portal that leads back from each site. They are not in the Places
   menu: the door to the street is the archway under the garden stair,
   the one to Hainmoor is in the tempietto, and the one to Nerathis is
   at the foot of the water steps on the quay.
4. On a phone: walk, look, and open the chat.

## Updating

As `wwwad`, in `/opt/palazzo`:

```
sudo -u wwwad -H bash
cd /opt/palazzo
git pull
npm ci --omit=dev
npm run build
uv sync --project node_modules/wwwad-core/server --no-dev
exit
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

A restart drops everyone here for a few seconds. Pages reconnect by
themselves and denizens rejoin without being asked.

To go back to an earlier build, do the same with
`git checkout <commit>` in place of `git pull`.

If `deploy/nginx.conf` or `deploy/palazzo.service` has changed, copy it
again as in steps 3 and 4.
