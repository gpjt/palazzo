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

**Not yet deployed: the doors' pictures as files** (built and tested
here on 17 December 2026). On the machine they are still written into
the page. "The first time: bringing the pictures out of the page", at
the end, is the order to deploy that in; until it has been followed,
"Installing" as it stands (with nginx serving the pictures) has not
been carried out for this site. The same move was made for Amagasa
Street that day, and each step did there what this note says it
should: that site's `docs/DEPLOY.md` has the record.

## What it is

| | |
|---|---|
| Address | `https://palazzo.gpjt.dev` |
| Folder | `/opt/palazzo` |
| Service | `palazzo`, from `deploy/palazzo.service` |
| Port | 8766, on `127.0.0.1` |
| Settings | `/etc/wwwad/palazzo.env` |
| nginx | `/etc/nginx/wwwad/palazzo.conf`, from `deploy/nginx.conf` |
| Pictures | `/opt/palazzo/static/pictures`, asked for at `/static/pictures/`. nginx serves them, and `WWWAD_SERVE_STATIC=no` in the settings tells the site's server not to |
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
   WWWAD_SERVE_STATIC=no
   ```

   What the four above the last are, and where they come from, is in
   core's `docs/SIGN-IN-SETUP.md`. The last tells the site's server to
   leave the doors' pictures to nginx (step 4, and "The doors'
   pictures" below). The file is never put in a repository.

   ```
   sudo chown root:wwwad /etc/wwwad/palazzo.env
   sudo chmod 640 /etc/wwwad/palazzo.env
   ```

3. **The service.**

   ```
   sudo cp /opt/palazzo/deploy/palazzo.service /etc/systemd/system/
   sudo systemctl daemon-reload
   sudo systemctl enable --now palazzo
   ```

   Give the server a few seconds, then read its log. (`systemctl`
   comes back as soon as the server has been started, before it has
   written anything: read in the same breath, the log stops at
   "Started".)

   ```
   sudo journalctl -u palazzo -n 20 --no-pager
   ```

   The log should say `listening on http://127.0.0.1:8766/` and should
   not carry the warning that no sign-in is set up. Of the pictures it
   should say:

   ```
   The Palazzo: /static/pictures/ is not served from here (WWWAD_SERVE_STATIC is no): requests for it get 404 unless a web server in front serves /opt/palazzo/static/pictures
   ```

4. **nginx.**

   ```
   sudo cp /opt/palazzo/deploy/nginx.conf /etc/nginx/wwwad/palazzo.conf
   sudo nginx -t && sudo systemctl reload nginx
   ```

   The file passes every request on to the site's server, but for those
   under `/static/pictures/`, which nginx answers from the folder
   itself.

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

## The doors' pictures

The views through the three doors are pictures in `static/pictures`,
which `place.json` lists as the site's static files (wwwad-core's
`docs/STATIC.md` is the account of those). The page asks for each at
`/static/pictures/` once it has started. A door whose picture does not
come shows mist, and leads where it led all the same: the worst a
mistake here can do is take the pictures away.

**Who sends them.** nginx: the `location /static/pictures/` block in
`deploy/nginx.conf` reads the folder itself. The site's server would
send them too, and `WWWAD_SERVE_STATIC=no` in its settings tells it not
to, so that a picture nginx fails to send shows as missing; otherwise
the server would quietly cover for nginx.

**To see who is sending them**, on the machine. The site's server,
asked on its own port, should refuse:

```
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8766/static/pictures/portal-amagasa.jpg
```

which prints `404`. nginx, asked itself, should send the picture:

```
curl -s -o /dev/null -D - -H 'Host: palazzo.gpjt.dev' http://127.0.0.1/static/pictures/portal-amagasa.jpg
```

which begins `HTTP/1.1 200 OK` and has `Content-Type: image/jpeg` and
`Accept-Ranges: bytes` among its lines. (The site's server says
`Accept-Ranges: none`: it sends a file whole or not at all.)

**To have the site's server send them instead**, if nginx's block gives
trouble. First the server:

```
sudo sed -i '/^WWWAD_SERVE_STATIC=/d' /etc/wwwad/palazzo.env
sudo systemctl restart palazzo
```

then take the `location /static/pictures/ { ... }` block out of nginx's
file for the site, leaving `location /`:

```
sudoedit /etc/nginx/wwwad/palazzo.conf
```

```
sudo nginx -t && sudo systemctl reload nginx
```

In that order no picture is missing at any moment. To hand them back
to nginx, the other way about: the block first, then the setting.

**When a picture is replaced or added**, `git pull` is all it takes:
nginx reads the file each time it is asked for, and browsers ask each
time whether theirs is still good. **When the list of folders in
`place.json` changes**, `deploy/nginx.conf` must change with it. In
`/opt/palazzo`, this prints the lines for it:

```
node node_modules/wwwad-core/scripts/static.cjs nginx
```

## Checking it

From anywhere:

```
curl -s -o /dev/null -D - https://palazzo.gpjt.dev/ | head -5          # 200, text/html
curl -s -o /dev/null -D - https://palazzo.gpjt.dev/auth/google/login | grep -i '^location'    # accounts.google.com, with redirect_uri=https%3A%2F%2Fpalazzo...
```

The pictures, on the machine, from the site's folder (or on any
machine with this repository at the deployed commit, after
`npm install`, with what follows `&&`):

```
sudo -u wwwad -H bash -c "cd /opt/palazzo && node node_modules/wwwad-core/scripts/static.cjs check https://palazzo.gpjt.dev"
```

It asks for one file from each folder `place.json` lists and says `ok`
when what comes is the file it has. Its last line says who sent it:
`part of it can be asked for` is nginx, and `it is sent whole or not at
all` is the site's own server.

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

## The first time: bringing the pictures out of the page

Not yet done for this site. The machine runs the palace with its pictures in
the page. These steps bring them out with the site working after each
one, and are the ones that were followed for Amagasa Street on 17
December 2026. Nothing about nginx as a whole changes: only this
site's file.

**1. The update, with the site's own server sending the pictures.**
What is there now, to come back to if need be:

```
sudo -u wwwad git -C /opt/palazzo log --oneline -1
```

The update:

```
sudo -u wwwad -H bash -c "cd /opt/palazzo && git pull && npm ci --omit=dev && npm run build && uv sync --project node_modules/wwwad-core/server --no-dev"
```

```
sudo systemctl restart palazzo
```

A few seconds later:

```
sudo journalctl -u palazzo -n 40 --no-pager | grep '/static/pictures/'
```

which should print a line ending
`The Palazzo: serving /static/pictures/ from /opt/palazzo/static/pictures`.
The server now sends the pictures, and nginx passes them on like
everything else:

```
curl -s -o /dev/null -D - -H 'Host: palazzo.gpjt.dev' http://127.0.0.1/static/pictures/portal-amagasa.jpg
```

`200`, `image/jpeg`, `Content-Length: 46169` and `Accept-Ranges: none`.
The site is whole at this point, and could be left so.

**2. nginx reads the pictures itself.** Keep the file nginx has,
outside the folder it includes, and put in the new one:

```
sudo cp /etc/nginx/wwwad/palazzo.conf /etc/nginx/palazzo.conf.before-pictures
sudo cp /opt/palazzo/deploy/nginx.conf /etc/nginx/wwwad/palazzo.conf
sudo nginx -t && sudo systemctl reload nginx
```

If `nginx -t` complains, nginx has not reloaded; put the old file back
before anything else, since a file that does not pass stops the next
reload for every site:

```
sudo cp /etc/nginx/palazzo.conf.before-pictures /etc/nginx/wwwad/palazzo.conf
sudo nginx -t && sudo systemctl reload nginx
```

Then the same request as before:

```
curl -s -o /dev/null -D - -H 'Host: palazzo.gpjt.dev' http://127.0.0.1/static/pictures/portal-amagasa.jpg
```

Now `Accept-Ranges: bytes`, which says nginx read the file itself,
with `200`, `image/jpeg`, `Content-Length: 46169`,
`Cache-Control: no-cache` and `X-Content-Type-Options: nosniff`.
`Accept-Ranges: none` would mean the block is not in use; a 403, that
the user nginx runs as may not read the folder.

**3. The site's server is told to leave them alone.**

```
printf '\nWWWAD_SERVE_STATIC=no\n' | sudo tee -a /etc/wwwad/palazzo.env > /dev/null
sudo systemctl restart palazzo
```

A few seconds later:

```
sudo journalctl -u palazzo -n 40 --no-pager | grep '/static/pictures/'
```

whose last line should say `is not served from here`. The server on
its own port now refuses:

```
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8766/static/pictures/portal-amagasa.jpg
```

`404`. And the pictures still reach a visitor, which can now only be
nginx's doing:

```
sudo -u wwwad -H bash -c "cd /opt/palazzo && node node_modules/wwwad-core/scripts/static.cjs check https://palazzo.gpjt.dev"
```

`ok`, and a last line ending `part of it can be asked for`.

**4. Look.** In a browser, on a desktop and on a phone, with the page
loaded afresh: each of the three doors shows the place beyond it (the
street beyond the archway under the garden stair, the moor in the
tempietto, the sea at the foot of the water steps). Go through one and
come back.

**To go back.** To the site's own server sending the pictures: "The
doors' pictures", above. To the site as it was before step 1:
"Updating", with `git checkout` and the commit that step 1 printed in
place of `git pull`, and the old file for nginx put back as in step 2;
take `WWWAD_SERVE_STATIC=no` out of the settings too, though a server
of that age does not read it.

When this has been done, this section becomes a record of it.
