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

**The doors' pictures are files beside the page, and nginx sends
them**, since 18 December 2026 (commit `1d51209`). "How the
pictures were brought out of the page", at the end, is the record.
"Installing" as it stands has still not been followed from nothing.

**Voice chat, and pictures on the buttons, go out by "Updating"**
(built 22 December 2026; `docs/DESIGN.md`, "Voice chat"). It needs
the whole update with the restart, since `package.json` and
`place.json` both change: the site moves from `wwwad-core` `73d34c3`
to `a73b154`. Nothing in nginx's file or the settings changes:
Amagasa Street and Nerathis have run voice behind this machine's
nginx with nothing added for it, and this site's nginx file is the
same as theirs but for its names. "Voice", below, says what to look
for. Giles deployed it on 22 December 2026 and set the reverb by ear
in the sound menu. Those numbers were then written into the page
(`tune` in `src/87-sound.js`), and he put that out the same day with
`git pull` and the build line, no restart, since only the page
changed.

**Moved to `wwwad-core` `2d7a06a` and `wwwad-walk` `d1e4746`** (22
December 2026, later; `docs/DESIGN.md`, "Done since the move", 7). It
goes out by "Updating", the whole of it, since `package.json`
changes. Only the page's shared code is different, and nothing a
visitor meets is meant to change: voices are as loud as they were,
the slider reads as it did, and what a browser remembered is kept.
The walking hint on a phone (6 in that list) goes out with it.
Deployed by Giles on 22 December 2026.

**A click no longer takes hold of the mouse; moved to `wwwad-walk`
`ebac33f`** (22 December 2026, last; `docs/DESIGN.md`, "Done since
the move", 8). It goes out by "Updating", the whole of it, since
`package.json` changes. Only the page is different. Worth a look
after, on a desktop: a click on the view does nothing but give it
the keyboard, a drag looks around, and the hint says nothing of
holding the view. Deployed by Giles on 22 December 2026, and right.

**The arrow keys look; moved to `wwwad-walk` `a6aa1fd`** (29
December 2026; `docs/DESIGN.md`, "Done since the move", 13). It
goes out by "Updating", the whole of it, since
`package.json` changes. Only the page is different. Worth a look
after, on a desktop: W, A, S and D walk, the four arrows look, and
the hint says so. Deployed by Giles, who reported on 30 December
2026 that he had tried it and found all of it right.

**The view from an avatar's eyes, and the microphone kept across a
change; moved to `wwwad-core` `6f94661` and `wwwad-walk` `59b59ac`**
(30 December 2026; `docs/DESIGN.md`, "Done since the move", 14). It
goes out by "Updating", the whole of it, with the restart: the
server's code is newer too (it reads where a figure's eyes are),
and the server and the page go together. A figure the server took
before the update is forgotten by the restart and sent again by its
wearer's page, as ever. Deployed by Giles on 30 December 2026 and
tried on a desktop and a phone.

**The view at the eyes of the visitor's own figure; moved to
`wwwad-core` `01b5c9c`** (30 December 2026; `docs/DESIGN.md`, "Done
since the move", 15). It goes out with the one above, by
"Updating", the whole of it, with the restart. Only the page is
different. Worth trying after, with a second person, each in the
palace's own figure: stand facing each other and look each other
in the face; each should see the other looking at them, and not
over their head or at their chest. Deployed by Giles on 30
December 2026 and tried on a desktop and a phone: right.

**Nothing nearer than 0.1 m is cut from the view** (30 December
2026; `docs/DESIGN.md`, "Done since the move", 16). Only the page
is different, and `package.json` is not: `git pull` and the build
line are enough, with no restart ("Updating"). Worth trying after:
in the cat,
walk nose first into the wall of the great hall beside a pilaster
and look about, and nothing should be cut open; then look across
the lake from the terrace and the quay, where the far shore and the
water's edge should be as steady as they were. Deployed by Giles
on 30 December 2026: the hall right, and the far houses flickering
as he moved.

**The houses across the lake drawn a little nearer in depth** (30
December 2026; `docs/DESIGN.md`, "Done since the move", 17). Only
the page is different: `git pull` and the build line are enough,
with no restart. Worth trying after: walk along the quay and the
terrace looking at the villages across the lake and down it, and
the houses should hold still. Deployed by Giles on 30 December
2026: they do, with a little flicker left at the far shoreline.

**Moved to `wwwad-core` `55b4e5f`: the site may be opened to everyone**
(30 December 2026; `docs/DESIGN.md`, "Done since the move", 18). It
goes out by "Updating", the whole of it, with the restart, and
comes up as it was: friends only. Opening it is a change to the
settings, made
**after** the update and not before, since the older server does not
start with the new line. Once for the machine, an empty list of those
kept out:

```
sudo touch /etc/wwwad/blocked.txt && sudo chown root:wwwad /etc/wwwad/blocked.txt && sudo chmod 640 /etc/wwwad/blocked.txt
```

Then for this site, the one line of its settings changed, and a
restart:

```
sudo sed -i 's|^WWWAD_ALLOWED_EMAILS=.*|WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt|' /etc/wwwad/palazzo.env && sudo systemctl restart palazzo
```

To see that it took (this prints the name of a file and nobody's
address):

```
sudo journalctl -u palazzo -n 30 --no-pager | grep "may join in"
```

It should say that anyone with a Google account may join in, but for
those listed in `/etc/wwwad/blocked.txt`. To go back to friends only:

```
sudo sed -i 's|^WWWAD_BLOCKED_EMAILS=.*|WWWAD_ALLOWED_EMAILS=/etc/wwwad/allowed.txt|' /etc/wwwad/palazzo.env && sudo systemctl restart palazzo
```

Keeping someone out, and finding the address behind a name, is in
core's `docs/SIGN-IN-SETUP.md`, "Keeping someone out of an open
site". Deployed by Giles on 30 December 2026, and the site opened
that day: he joined with a Google account that was on no list,
was turned away with an address in the list of those kept out, and
found whose account a name was by the log.

**Moved to `wwwad-core` `0ff39b7`: a "Privacy" link in the row of
buttons** (30 December 2026; `docs/DESIGN.md`,
"Done since the move", 19). The page alone changed, so
`git pull` and the build line are enough, with no restart
("Updating"). To check it: open the site in a window that is not
signed in. "Privacy" should stand to the right of "Sign in with
Google", and lead to `https://wwwad.gpjt.dev/privacy.html` in a tab
of its own. Sign in and join in: it should still be there, last in
the row after Chat, the count of watchers (when someone is watching)
and You, and on a phone the four should fit one row. It goes while
the You panel or the box for typing chat is open. Deployed by Giles
on 31 December 2026 and tried on a desktop and a phone: right.

**Moved to `wwwad-core` `c8f8e23`: "Tuning" at `?sound=tune`** (2
January 2027; `docs/DESIGN.md`, item 26). The whole update, since
`package.json` is touched. To check it, with a second person or a
second device signed in and joined in: at the palace's plain
address the sound menu (the arrow beside the loudspeaker, with the
sound on) should hold "Voices" and "Reset the volume" and nothing
under them. Then open the palace with `?sound=tune` on the end of
its address: the menu should also hold "Tuning", open, with eight
controls, "Reset tuning", "Copy settings as JSON" and a line about
the nearest voice. Move "Reverb amount" and the other's voice
should change; load the page again and it should be back at 0.15.
Deployed by Giles on 2 January 2027, who went through those
steps and confirms it works as described.

**Moved to `wwwad-core` `3cdfbf0`: a page closes its own
connection as it is left** (2 January 2027; `docs/DESIGN.md`, item
27). The whole update, since `package.json` is touched. To check
it, alone in the palace, joined in, with no other tab on it: walk
a few steps, put `?sound=tune` on the end of the address and press
Enter; there should be nobody where you had walked to. Then load
the page again with Shift held, and again there should be nobody
but you. Before this update each of those left the visitor you had
been standing in the place.

**Left with no `.venv`, and how** (found on 1 January 2027).
The agent that had just taken over Amagasa Street found its server
running from memory, with no program on disk to start from, and
Giles's listing of the machine that evening showed the same of this
site: no `node_modules/wwwad-core/server/.venv/bin/wwwad-server`
here. **The fault was in the records below and in the commands
given with them.** Several say of an update that moved a pin that
"the page alone changed, so `git pull` and the build line are
enough, with no restart". That was wrong each time: a moved pin
changes `package.json`, and "Updating" has always said the short
update is for when it is untouched. The command given to Giles for
those updates had `npm ci` in it, so that the page would be built
from the new shared code, and neither `uv sync` nor a restart
after it. `npm ci` took the `.venv` away with `node_modules`, and
the server ran on from what it had in memory. A restart, a crash or
a reboot would have left the site down. Which of the entries below
were so: every one that names a move of `wwwad-core` or
`wwwad-walk` and says the build line was enough. The cure is the
whole update, given to Giles on 1 January 2027 as the one line now
in "Updating". **He ran it that night, for this site and the other,
and reports that "all looks good"**: the line ends by listing the
server's program and saying the service is active, and he was asked
to sign in and join in after. That update was of the commit before
the guard. The guard went out after it by the short update, the
same night, which "ran with no errors": so the build found the
pinned commits installed and a `.venv` there, and said nothing.
"Updating" now says which update to use by one test alone
(are `package.json` or `place.json` touched?), and the build
refuses or warns (`docs/DESIGN.md`).

**Moved to `wwwad-walk` `6ef3ccb` and `wwwad-core` `e7389ac`** (1
January 2027; `docs/DESIGN.md`, "Done since the move", 22 and 23).
The page alone changed (core's part is a test tool), so `git pull`
and the build line are enough, with no restart ("Updating"). To
check it, on an iPhone if one is to hand: walk with the left thumb
held on the joystick, and tap the left of the screen with another
finger. The joystick should stay under the thumb. On any phone,
walking and looking should be as they were. Deployed by Giles on 1
January 2027.

**Tours, and `wwwad-core` `0c841be`** (31 December 2026;
`docs/DESIGN.md`, "Done since the move", 22). The page alone changed
(the pin brings only a test tool), so `git pull` and the build line
are enough, with no restart ("Updating"). To check it, put
`?tour=palace` after the site's address: the page should open on the
terrace with a bar at the foot, nobody else there and no way to sign
in, and the arrows should step through four views. Deployed by Giles
on 31 December 2026: the tour works on the live site.

**Moved to `wwwad-core` `407838b`: the framed avatar is seen level**
(31 December 2026; `docs/DESIGN.md`, "Done since the move", 21). The
page alone changed, so `git pull` and the build line are enough, with
no restart ("Updating"). To check it, wearing a figure from a file
(core's test cat): look well up, at the sky or at someone's face,
and press You. The figure in the frame should be seen from the side,
as if from level with it, and not from underneath; the same looking
down, and not from above. Deployed by Giles on 31 December 2026 and
tried: right.

**Moved to `wwwad-core` `be1f55b`: an avatar's head tips too** (31
December 2026; `docs/DESIGN.md`, "Done since the move", 21). The
server and the page both changed, so it goes out by the whole
update with the restart ("Updating"). To check it, two people who
have joined in, or one person in two windows signed in as two
accounts, one of them wearing a figure whose file hangs its `eyes`
from a head bone (core's test cat does). **Use a private window, or
clear this site's cached files first, in the browser that
watches**: one that fetched the figure before this update keeps the
old form for a year, and shows no tip. The wearer looks up and then
down, and the other should see the figure's head tip with them.
Deployed by Giles on 31 December 2026 and tried with the cat, on a
desktop and a phone: right. What he found beside it is in
`docs/DESIGN.md`, "Done since the move", 21.

**Heads that tip with a visitor's view** (31 December 2026;
`docs/DESIGN.md`, "Done since the move", 20). The page alone
changed, so `git pull` and the build line are enough, with no
restart ("Updating"). To check it, with two people who have joined
in, or one person in two windows signed in as two accounts: one
looks up and then down, and the other should see
the head and its dark glasses tip up and down with them, from in front
and from the side. Looking straight up or down, the head stops
about a third of the way. Deployed by Giles on 31 December 2026
and tried: right.

**Moved to `wwwad-core` `39b4d7e`: a microphone turned off and on is
heard again** (23 December 2026; `docs/DESIGN.md`, "Done since the
move", 9). It goes out by "Updating", the whole of it, since
`package.json` changes. Only the page's shared code is different.
Worth trying after, with a second person: turn the microphone off
and on, and be heard again. Deployed by Giles on 23 December 2026,
who checked it and found it working.

**Figures of a visitor's own go out by "Updating"** (built 28
December 2026; `docs/DESIGN.md`, "Figures of a visitor's own"). It
needs the whole update with the restart, since `package.json` and
`place.json` both change: the site moves to `wwwad-core` `e6f24ec`.
Nothing in nginx's file or the settings changes. "Figures of a
visitor's own", below, says what the log should say and what to try.
Deployed by Giles on 29 December 2026, the first site with avatars
and the first behind nginx, where nothing needed changing for them.
He tried it on a desktop and on a folding phone, open and shut, and
with a second visitor: "What Giles found", under that heading, has
it.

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
   uv sync --project node_modules/wwwad-core/server --no-dev
   npm run build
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

   **The site is open to everyone since 30 December 2026** (the entry
   near the top of this file): on the machine the sixth line is now
   `WWWAD_BLOCKED_EMAILS=/etc/wwwad/blocked.txt`, a list of the
   addresses kept out, where the other was a list of those let in.
   A site has one or the other.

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

## Voice

`place.json` turns it on (`"voice": {"radius": 12}`); wwwad-core's
`docs/VOICE.md` is the owner's guide, with what it costs in bandwidth
and what each setting does. To turn it off, take that entry out of
`place.json` in the repository and update: the loudspeaker and the
microphone go, and the server hands out no voice connections.

A page that listens or speaks opens a second WebSocket, at `/voice`,
beside the ordinary one at `/ws`. `location /` in this site's nginx
file covers both, and how a WebSocket is passed on is set once for
every site, so nginx needs nothing.

After the restart the service's log should have a line saying that
voice is on:

```
sudo journalctl -u palazzo -n 30 --no-pager | grep -i voice
```

It should read `voice is on: heard within 12 m, at most 4 voices to a
listener`. Then, in two browsers signed in as two people, standing
near each other, both joined in:

1. Each has four round buttons at the top right and a fifth beside
   the first: a loudspeaker with an arrow, a microphone with a line
   through it, a pin (Places) and full screen. Someone who has not
   joined in has only the pin and full screen.
2. In both, press the loudspeaker. In one, press the microphone and
   say yes when the browser asks. Speak: the other should hear it.
   Use headphones on at least one if they are in the same room.
3. Walk one of them away: the voice should fade, and be gone by
   twelve metres.
4. On a phone held upright, the title should sit below the buttons,
   not under them.

**If the sound and a microphone are on and nothing is heard**, open
the browser's developer tools on the listening page, on its Network
tab, filtered to WebSockets (`WS`), and press the loudspeaker off and
on. There should be a second connection, to `/voice?ticket=...`, that
stays open. If it fails or closes at once, the trouble is between the
browser and the site's server. If it stays open, the trouble is in
the page.

Flavio, the bot on the terrace, neither hears nor speaks: the server
sends a bot no voice.

## Figures of a visitor's own

The palace lets someone who has joined in bring a figure of their
own, in a file, and be seen in it: `place.json` says `"avatars":
true`. wwwad-core's `docs/AVATARS.md`
(`node_modules/wwwad-core/docs/AVATARS.md`) has what a file must be
and what the server does with one. To turn it off, take that line out
of `place.json` in the repository and update.

What it asks of the machine:

- **Nothing of nginx.** A page sends a file on a WebSocket at
  `/avatar`, and fetches figures from addresses under `/avatar/`.
  `location /` in this site's nginx file covers both. (So it did,
  when Giles deployed this on 29 December 2026.)
- **Nothing on disk.** The figures the server has taken are kept in
  its memory, at most a hundred. A hundred of the largest a file may
  make would be about a hundred megabytes; ordinary ones are a tenth
  of a megabyte each or less. Restarting the service forgets them
  all, and each wearer's page sends its file again by itself, so for
  a few seconds after a restart people are drawn under the palace's
  parasols.
- **Some work for the processor**: checking a file takes from a few
  thousandths of a second to six seconds, at which the server gives
  up on it. Only people who may join in, and the site's bots, can
  send one, and each only five at once and then one every thirty
  seconds. (The site being open to everyone, that is anyone with a
  Google account.)

It comes with an ordinary update ("Updating", below, the whole of it:
`place.json` and `package.json` have both changed, so the service is
restarted). After the restart the service's log should say so:

```
sudo journalctl -u palazzo -n 30 --no-pager | grep -i figures
```

It should read `figures of a visitor's own are taken: at most 100
held at once, in memory`. Then, signed in and joined in:

1. Press You. There should be a row that says "Your avatar: site
   default", with "Choose a file" and "From an address", and beside
   the panel (above it on a phone held upright) a frame, "You, as
   others see you", with a figure in a linen coat under a parasol of
   your colour, turning.
2. Choose a file. One to try is
   `node_modules/wwwad-core/test/avatars/walker.glb`, copied to the
   device. The row should say "Your avatar: walker.glb, 702
   triangles", and the frame should show that figure.
3. Press Change. A second person, joined in, should see the first in
   it, and the first's name over its head.
4. Press You and "Take it off", then Change: back under a parasol.

Someone watching who has not signed in sees no avatars: they are
shown everyone as the palace's own figures, as they are shown no
names. That is how the shared server is meant to behave.

A figure is not private: the server gives it to anyone who asks for
it by its address.

### What Giles found (29 December 2026)

On the deployed site, on a desktop and on a Samsung folding phone
both open and shut (shut, it is cramped and usable), with a second
visitor. All of the steps above were as they say, a figure fetched
from GitHub's raw address among them, and so were: the walker, the
cat and the Blender figure seen by a second visitor; voice while a
figure was put on; and a figure coming back by itself after the
service was restarted. What differed:

- **On the phone, the You panel was gone on coming back from
  choosing a file**, twice, with him standing where he had been and
  the file not worn. The likely cause is a connection lost while
  the file chooser was in front, which shut the panel. The shared
  code no longer shuts it then, and keeps the file until the
  connection is back. Not reproduced, so **whether that cures it is
  for him to find on the phone**.
- **The heaviest test figure** (`boxes.glb`, 94 bones) took about
  two seconds, by eye, from choosing it to the row naming it.
- **Joining in after signing in, the box had no row for an avatar**,
  and he was then drawn in the one his browser remembered. The box
  now says what will be worn, with "Take it off". There is no
  picture of it there, and a file cannot be chosen there: until
  someone has joined in the page is not told that the palace takes
  avatars, and the server takes a file from nobody else.
- **The frame was faint.** It is a gilt picture frame since, with
  the scene inside it washed out (`docs/DESIGN.md`, "Seeing
  yourself").

All three went out by "Updating" on 29 December 2026 (`wwwad-core`
`2aed125`), and he tried them that evening, on a desktop and on the
folding phone open and shut. The panel stayed open after a file was
chosen on the phone, and the file was worn: cured. The box for
joining in said what would be worn, and "Take it off" there worked.
The gilt frame and the wash looked right, indoors too. Two things
were still wrong on the phone, both cured in the shared code since
(`wwwad-core` `309d048`, by "Updating", the whole of it) and **not
yet deployed**:

- The box for an address sometimes shut while he was in another
  app copying one (when the phone let go of the connection).
- With the phone open, the keyboard covered half the frame: the
  panel rode up above it and the frame did not. Shut, there is no
  room for the frame with the keyboard up, which he does not mind.
  The frame now keeps above a keyboard, and pressing You no longer
  brings the keyboard up at all.

Also seen in his pictures, and left for the better chat box: with
the keyboard up the raised panel lies over the title and the row of
buttons at the top.

**The box for joining in is the You panel since** (`wwwad-core`
`081245f`, the project's decision 34; deployed and tried by him
the same evening, below). He
wanted the two "as close to identical as possible", the gilt frame
with his figure in it included, and that took a change to the
protocol: the server now says that the palace takes avatars as a
page connects, and takes a file from anyone who has signed in. The
one difference left is the main button, "Join in" for "Change". It
goes out by "Updating", the whole of it: **the server and the page
must go together**. To try after: sign out and in again, and
compare the box with the You panel; choose a file in the box and
join in, and have a second visitor see the figure from the first;
and on the phone, choose a file from the device and come back to
the panel still open with the row naming the file.

**Tried by Giles on 29 December 2026, the third trial that day**, on
a desktop and the folding phone open and shut, with a second
visitor, after deploying `69a5869`. All of it was as meant: the two
boxes alike; a file chosen before joining in and seen by the other
from the first; a figure the server had forgotten (the service
restarted while he was signed out) sent as the box opened; and on
the phone the box for an address kept each of three times, the
frame above the keyboard, and no keyboard on pressing You. One
thing seen: joining in after that restart, the second visitor saw
"a very short blink" of the palace's own figure before his avatar.
Likely the moments in which the other page fetches a newcomer's
figure, which the shared code has always spent drawing the site's
own; not shown, and not cured.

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
   the one to the Interstice is in the tempietto, and the one to Nerathis is
   at the foot of the water steps on the quay.
4. On a phone: walk, look, and open the chat.

## Updating

As `wwwad`, in `/opt/palazzo`:

```
sudo -u wwwad -H bash
cd /opt/palazzo
git pull
npm ci --omit=dev
uv sync --project node_modules/wwwad-core/server --no-dev
npm run build
exit
```

then:

```
sudo systemctl restart palazzo
```

`npm ci` empties `node_modules` and fills it again, which takes the
server's `.venv` with it; that is why `uv sync` is run every time, and
why the service is restarted afterwards. **Never the one without the
other.** A site left with no `.venv` runs on from memory and cannot
start again after a restart, a crash or a reboot, and nothing shows it
(it happened here: "Left with no `.venv`", above). The whole update
on one line, which restarts the service only if everything before it
worked and the server's program is there:

```
sudo -u wwwad -H bash -c "cd /opt/palazzo && git pull && npm ci --omit=dev && uv sync --project node_modules/wwwad-core/server --no-dev && npm run build && ls -l node_modules/wwwad-core/server/.venv/bin/wwwad-server" && sudo systemctl restart palazzo && systemctl is-active palazzo
```

If it stops early, do not restart by hand: the running server may be
all there is.

**Which update: look at `package.json` and `place.json`, and at
nothing else.** If the commits being deployed touch either, it is
the whole update, whatever the change is for. A pin that moved for
a test tool alone has still moved, and the build takes the shared
page code from `node_modules`. When neither file is touched, `git
pull` and the build line are enough, with no restart: the server
reads the page from disk for each request.

```
sudo -u wwwad -H bash -c "cd /opt/palazzo && git pull && npm run build"
```

**There is no `npm ci` in the short update, and there must never
be.** The build guards both mistakes since 1 January 2027
(`build.mjs`): it refuses, writing nothing, when `node_modules` does
not hold the commits `package.json` names, which is what the short
update meets after a pin has moved; and it prints a `NOTE` when the
server has no `.venv`. A refusal means the whole update. A `NOTE`
on the deployed machine means `uv sync` before anything else. (In
the whole update `uv sync` comes before the build for that reason:
a `NOTE` is then always a fault, and never to be passed over.)

A restart drops everyone here for a few seconds. Pages reconnect by
themselves and denizens rejoin without being asked.

To go back to an earlier build, do the same with
`git checkout <commit>` in place of `git pull`.

If `deploy/nginx.conf` or `deploy/palazzo.service` has changed, copy it
again as in steps 3 and 4.

## How the pictures were brought out of the page

A record, 18 December 2026. The machine ran this site with its
pictures in the page (commit `fde22b2`). Giles ran the commands,
for this site and the other two that moved with it, in the order that
had been followed for Amagasa Street the day before:

1. **The update, with the site's own server sending the pictures**:
   "Updating", and the server's log saying it was serving
   `/static/pictures/`.
2. **nginx reads the pictures itself**: the file nginx had for the
   site kept as `/etc/nginx/palazzo.conf.before-pictures`, and
   `deploy/nginx.conf` put in its place.
3. **The site's server told to leave them alone**:
   `WWWAD_SERVE_STATIC=no` added to the settings, and the server
   restarted.
4. **Looked at.**

Giles reports all three sites confirmed, on a desktop and on a phone.
What each command printed was not passed on and is not recorded.

Asked from another machine afterwards, by Claude:

- The public page is the one built from `1d51209`, byte for
  byte.
- Each of the three pictures comes as the file in this repository.
- wwwad-core's `check` says `ok`, 304 when asked again, and "part of
  it can be asked for": nginx is sending them. (Step 3 cannot be seen
  from outside; that the site's server no longer sends them rests on
  Giles's report.)
- A picture comes with `Content-Type: image/jpeg`,
  `Cache-Control: no-cache`, `X-Content-Type-Options: nosniff` and
  `Accept-Ranges: bytes`.
- The folder's own address gets 403, a name starting with a dot 404,
  and a name with no file 404.

To go back to the site's own server sending the pictures: "The
doors' pictures", above. The kept file
`/etc/nginx/palazzo.conf.before-pictures` is of no further use and may
be removed.
