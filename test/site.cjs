// What the shared test tools need to know about this site. The tools are wwwad-core's (test/tools: prod, fail, shot, voice) and
// wwwad-walk's (test/tools: prod, live, presence, portal); each says at its top what it reads from here.
module.exports = {
  name: 'palazzo',                                          // the page is served to the tests at https://palazzo.test/
  called: 'the palace',                                     // in the wording of checks
  flag: '__PALAZZO_TEST__',                                 // the global the page reads its test settings from
  quick: { q: { shadowSize: 1024, reflection: 256 } },      // light enough to run a live frame loop under software rendering

  // Two browsers at once. The palace is thinned out (cfg) and its phone drawn at single density: two software-rendered
  // copies of all of it are too slow to test with.
  presence: { front: [0.6, -3], behind: [1.0, 1.5], third: ['the great hall', [0, -27.2]], phoneDensity: 1,
    cfg: { q: { reflection: 128, terrainN: 110, midTrees: 120, nearTrees: 90 } } },

  // Voice: where the one who speaks stands, where the one who listens stands (on the terrace, four and a half metres apart,
  // well within the radius in place.json), and the listener at that same spot turned so the speaker is square on their
  // right, then on their left. The speaker is north of the listener: facing west (90) puts the north on the right. Thinned
  // out as for presence, since this too is two software-rendered copies of the palace.
  voice: { speaker: { walk: [0.6, -3] }, listener: { walk: [1.0, 1.5] }, onRight: { walk: [1.0, 1.5], yaw: 90 }, onLeft: { walk: [1.0, 1.5], yaw: 270 }, phoneDensity: 1,
    cfg: { q: { reflection: 128, terrainN: 110, midTrees: 120, nearTrees: 90 } } },

  // Figures of a visitor's own (the avatar test): the middle of the court in front of the loggia, on the terrace, where four
  // of them stand in a row in the sun, and a view from five and a half metres off that looks at them with the palace behind.
  // The page that joins in draws all the time, and is thinned out as for presence: taking a picture of the whole palace
  // drawn in software timed out once, at the end of a long run.
  avatars: { at: [0, 7, -2], view: { walk: [0, 3.5], yaw: 0 },
    cfg: { q: { reflection: 128, terrainN: 110, midTrees: 120, nearTrees: 90 } } },

  // Where a visitor with no link starts, and one place by the name a link would use.
  spots: { start: [0, 3.5], named: ['quay', [-1.5, 46.8]] },

  // Each portal: where to stand to walk into it, what the page says, the place its link asks the other site for, and the
  // place here (and where that is) that the other site's portal asks for.
  portals: [
    { to: 'the street', key: 'amagasa', start: { walk: [0.4, 24], yaw: 0 }, sign: 'To Amagasa Street', asks: 'palazzo-gate', back: 'amagasa-door', at: [0, 18.5], y: 1.4 },
    { to: 'the Interstice', key: 'interstice', start: { walk: [28.3, 51.3], yaw: 180 }, sign: 'To the Interstice', asks: 'palazzo-door', back: 'interstice-door', at: [28.3, 52.7], y: 1.85 },
    { to: 'Nerathis', key: 'nerathis', start: { walk: [0, 49.8], yaw: 180 }, sign: 'To Nerathis', asks: 'palazzo-door', back: 'nerathis-door', at: [0, 48.8], y: 1.4 },
  ],
};
