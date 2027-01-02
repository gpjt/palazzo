// ===========================================================================
// Voice chat, and the sound controls at the top of the page. Both are
// wwwad-core's shared code: wwwad-voice.js works the microphone and plays
// the people nearby, and wwwad-sound.js is the loudspeaker, the microphone
// button and the menu a visitor works them with. This file tells them about
// the palace. CLAUDE.md, "Voice chat", says what may be changed here and what
// may not; node_modules/wwwad-core/docs/VOICE.md is the guide. Brought from
// the site template's src/85-sound.js on 22 December 2026, as it stood.
//
// A visitor who has joined in hears the others who have, each quieter with
// distance and from the side they are on, and can speak to them. Nobody else
// hears or is heard. With no server, or with no "voice" entry in place.json,
// none of this shows.
// ===========================================================================

let voice = null;                                          // voice chat, once the page has a connection to ask
let sound = null;                                          // the sound controls
const voiceRight = new THREE.Vector3();

function bindSound() {
  if (net.client) voice = wwwadVoice({
    client: net.client,
    me: () => [P.x, P.gy, P.z],                             // where this visitor is: their feet, as the server is told
    where: (id) => { const v = net.visitors.get(id); return v ? [v.x, v.y, v.z] : null; },       // where someone else is, as they are drawn
    // The way the right-hand side of the view points: what is on the right of the screen is heard in the right ear.
    right: () => { camera.updateMatrixWorld(); voiceRight.setFromMatrixColumn(camera.matrixWorld, 0); return [voiceRight.x, voiceRight.y, voiceRight.z]; },
    // How the palace sounds: its reverb. Giles's numbers, set by ear on the deployed palace on 22 December 2026, in the sound
    // menu under "Advanced" (since 2 January 2027 "Tuning", shown only at ?sound=tune), and given as what "Copy settings as JSON" copied. A little of it, short and bright, as stone
    // answers, and fading with distance as the voice itself does. How much the far ear hears of someone to one side he left
    // as the shared code has it, so it is not said here. Change these only to numbers he gives.
    tune: { reverb: 0.15, reverbSeconds: 0.9, reverbBright: 8100, reverbDelayMs: 20, reverbFar: 1 },
    changed: (what) => { if (sound) sound.voiceChanged(what); },
    notice: (text) => { if (sound) sound.note(text); },
  });
  sound = wwwadSound({
    buttons: $('sound'), box: $('soundBox'), buttonClass: 'chip', voice,
    // A place with a sound of its own (wind, rain, a fountain) gives it to the controls here, and the loudspeaker then works
    // it and voices together, with a slider for each in the menu. `play` says whether it should be heard at all; `level` is
    // what to multiply your own loudness by: 1 as your code makes it, and otherwise the owner's mix times the visitor's slider.
    //   background: (play, level) => { ... }, backgroundLabel: 'Wind',
    wake: () => { if (voice) voice.wake(); },
    closeOthers: closePlaces,                               // the sound menu and the Places menu open in the same corner: one at a time
    refocus: () => canvas.focus({ preventScroll: true }),   // after a press on one of these buttons the keys still walk
  });
  $('placesBtn').addEventListener('click', () => sound.closeMenu());
}
