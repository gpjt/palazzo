
// ===========================================================================
// Other visitors. The shared code (wwwad-visitors.js in wwwad-core) keeps the list of
// who is here, their names over their heads and the chat box; this file draws
// them, each as someone under a parasol, and tells the
// shared code about the palace. If there is no server, none of this shows and
// the palace is walked alone.
//
// A visitor may wear a figure of their own, from a file (wwwad-core's
// docs/AVATARS.md). The shared code works out where its points are; this file
// puts them in a mesh, in the palace's manner: lit by its sun, darkened by
// its shadows, with a patch of shade at the feet, and no parasol. See
// "figures of a visitor's own" below.
// ===========================================================================

// --- the figure ------------------------------------------------------------------
// A visitor here is someone in a long linen coat under a parasol of their own colour: the street's umbrella, for better weather.
// Four instanced meshes (figures, their heads, parasols, and a patch of shade under each), none drawn until someone comes. They
// are lit by the same sun as everything else, are not colliders, and are left out of the lake's reflection.
// The head is a mesh of its own because it tips at the neck with its visitor's view, up and down, so that the others can see
// where they are looking. For that to show, a head has a front: dark glasses across the eyes, which is what a visitor's view
// is drawn from; a nose; and hair over the crown and the back, so that from the side the line between face and hair tips too.
const VISITOR_MAX = 32;                                    // how many visitors from the network are drawn at once
const COATS = [[0.78, 0.72, 0.6], [0.55, 0.63, 0.72], [0.74, 0.56, 0.5], [0.56, 0.66, 0.54], [0.66, 0.62, 0.74], [0.4, 0.44, 0.52], [0.82, 0.8, 0.76]];       // linens, kept below white so the sun does not wash them out
const EYES = 1.61;                                         // where the palace's own figure sees from, in metres above its feet at its middle size: the middle of its head and of its dark glasses, below. The view is put there (90-player.js, and `worn` below)
const NECK = 1.52, NECK_MOST = 0.6;                        // how high the neck is, where the head tips; and the most it tips, in radians (34 degrees). A visitor may look nearly straight up or down; past this the head stays where it is
let drawVisitors = () => 0;                                // set by buildVisitors; draws the visitors in the list and says how many
function buildVisitors() {
  const paint = (g, c) => { g.deleteAttribute('uv'); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).map((_, i) => c[i % 3]), 3)); return g; };
  const cloth = [1, 1, 1], face = [0.66, 0.54, 0.46], dark = [0.16, 0.14, 0.13], wood = [0.36, 0.25, 0.17], glass = [0.03, 0.03, 0.04];       // cloth takes each visitor's own coat colour
  const figure = mergeGeometries([                         // stands on y = 0, faces +z
    paint(new THREE.CylinderGeometry(0.16, 0.27, 1.15, 10).translate(0, 0.865, 0), cloth),                 // coat, shin to shoulder
    paint(new THREE.SphereGeometry(0.2, 10, 6).scale(1, 0.42, 0.72).translate(0, 1.43, 0), cloth),          // shoulders
    ...[-1, 1].map((sx) => paint(new THREE.BoxGeometry(0.1, 0.3, 0.13).translate(sx * 0.075, 0.15, 0), dark)),
    paint(new THREE.CylinderGeometry(0.012, 0.012, 1.0, 5).translate(0.14, 1.7, 0.05), wood),               // the parasol's stick
  ], false);
  const head = mergeGeometries([                           // in the figure's own measure, so the same matrix places it; tipped about the neck when it is drawn
    paint(new THREE.SphereGeometry(0.105, 12, 8).translate(0, 1.61, 0), face),                              // head
    paint(new THREE.SphereGeometry(0.112, 10, 6, 0, TAU, 0, 1.35).rotateX(-0.85).translate(0, 1.612, -0.008), dark),       // hair: over the crown and down the back
    // Dark glasses: two lenses, a bridge between them and an arm back to each ear, each a patch of a ball a little larger
    // than the head. (A ball's patch: so far round from the front, PI / 2, and so far down from the crown.)
    ...[-1, 1].map((sx) => paint(new THREE.SphereGeometry(0.11, 5, 3, PI / 2 + sx * 0.5 - 0.36, 0.72, 1.36, 0.44).translate(0, 1.61, 0), glass)),       // lenses
    paint(new THREE.SphereGeometry(0.109, 2, 1, PI / 2 - 0.16, 0.32, 1.43, 0.1).translate(0, 1.61, 0), glass),              // bridge
    ...[-1, 1].map((sx) => paint(new THREE.SphereGeometry(0.109, 4, 1, PI / 2 + sx * 1.2 - 0.36, 0.72, 1.45, 0.07).translate(0, 1.61, 0), glass)),       // arms
    paint(new THREE.SphereGeometry(0.021, 6, 4).scale(0.8, 1, 1.1).translate(0, 1.578, 0.106), face),        // nose
  ], false);
  const canopy = mergeGeometries([new THREE.ConeGeometry(0.8, 0.27, 18, 1, true).translate(0.14, 2.245, 0.05), new THREE.SphereGeometry(0.03, 6, 4).translate(0.14, 2.39, 0.05)], false);
  const figures = new THREE.InstancedMesh(figure, std({ vertexColors: true, roughness: 0.85 }), VISITOR_MAX);
  const heads = new THREE.InstancedMesh(head, figures.material, VISITOR_MAX);
  heads.name = 'visitor heads';                            // for a test to find
  const parasols = new THREE.InstancedMesh(canopy, std({ roughness: 0.75, side: THREE.DoubleSide }), VISITOR_MAX);
  const shade = new THREE.InstancedMesh(new THREE.CircleGeometry(0.62, 18).rotateX(-PI / 2).translate(0.14, 0.03, 0.05), new THREE.MeshBasicMaterial({ color: 0x0a1418, transparent: true, opacity: 0.2, depthWrite: false }), VISITOR_MAX);
  const M4 = new THREE.Matrix4(), R = new THREE.Quaternion(), S = new THREE.Vector3(), at = new THREE.Vector3(), C = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
  for (const mesh of [figures, heads, parasols, shade]) { mesh.setColorAt(0, C.setRGB(1, 1, 1)); mesh.frustumCulled = false; mesh.layers.set(1); mesh.count = 0; scene.add(mesh); }
  figures.receiveShadow = heads.receiveShadow = parasols.receiveShadow = true;    // they darken in the palace's shadow, but cast none of their own: the shadow map is drawn once
  // Where a head goes: the figure's own place, with the head tipped about the neck as far as its visitor looks up or down and
  // no further than a neck goes. The figure faces +z, so looking up is a turn the other way about x.
  const TIP = new THREE.Matrix4(), HEAD = new THREE.Matrix4();
  const headAt = (body, pitch) => {
    const turn = -Math.max(-NECK_MOST, Math.min(NECK_MOST, pitch || 0));
    TIP.makeRotationX(turn).setPosition(0, NECK * (1 - Math.cos(turn)), -NECK * Math.sin(turn));       // a turn about the neck, not about the feet: the neck stays where it is
    return HEAD.multiplyMatrices(body, TIP);
  };

  // --- figures of a visitor's own -------------------------------------------------
  // Someone wearing one has v.avatar, from the shared code: v.avatar.figure is what does not change (its triangles, and a
  // colour for each part), and v.avatar.step(speed, dt) gives where every point is now, with its movements played to suit
  // how fast they are going. Each wearer gets a mesh of their own, made when they are first drawn and thrown away when
  // they go or take the figure off. It is drawn as the palace draws its own people: the same kind of material under the
  // same sun, darkened by the palace's shadow and casting none, left out of the lake's reflection, with a patch of shade
  // painted at its feet (smaller than a parasol's, and under the figure's own middle). It has no parasol: the figure is
  // the wearer's choice, and its colours are kept.
  const worn = new Map();                                  // a visitor's id -> the mesh they are drawn with
  const wornMaterial = std({ vertexColors: true, roughness: 0.85, flatShading: true });       // flat, so no normals are needed: the points move every frame
  const wornShade = new THREE.InstancedMesh(new THREE.CircleGeometry(0.4, 18).rotateX(-PI / 2).translate(0, 0.03, 0), shade.material, VISITOR_MAX);
  wornShade.frustumCulled = false; wornShade.layers.set(1); wornShade.count = 0; scene.add(wornShade);
  // The visitor's own figure, which they are shown while the You panel is open (v.self: `self: true`, below). The shared code
  // stands it in front of them and knows nothing of walls, so it is drawn last of all and over everything: marked as
  // see-through, which it is not, so that three.js leaves it until the rest is drawn, with what the rest left of how near
  // things are wiped first, so that it still hides its own far side. It has no patch of shade: it does not stand on the ground.
  const ownMaterial = wornMaterial.clone(); ownMaterial.transparent = true;
  const overAll = (mesh, order) => { mesh.renderOrder = 1e6 + order; if (!order) mesh.onBeforeRender = (renderer) => renderer.clearDepth(); mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; mesh.layers.set(1); mesh.receiveShadow = true; return mesh; };
  // And the palace's own figure for a visitor who wears none: the coat and the parasol as meshes of their own, so that they
  // too can be drawn over everything.
  const ownPlain = [figures, parasols, heads].map((mesh, i) => { const part = overAll(new THREE.Mesh(mesh.geometry, mesh.material.clone()), i); part.material.transparent = true; part.visible = false; scene.add(part); return part; });
  // Behind it, the scene inside the frame is washed out, so that the figure reads as a picture of the visitor and not as
  // someone standing in the place: a pale sheet across the frame's square (v.square, its four corners in the place, from the
  // shared code), drawn after everything but the figure itself and over whatever is there.
  const wash = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xf3f0e8, transparent: true, opacity: 0.5, depthTest: false, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide }));
  wash.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3)); wash.geometry.setIndex([0, 1, 2, 0, 2, 3]);
  wash.renderOrder = 1e6 - 1; wash.frustumCulled = false; wash.matrixAutoUpdate = false; wash.layers.set(1); wash.visible = false; scene.add(wash);
  const inView = new THREE.Frustum(), viewMatrix = new THREE.Matrix4(), round = new THREE.Sphere();
  function wear(v) {
    const figure = v.avatar.figure, corners = wwwadAvatarCorners(figure), geometry = new THREE.BufferGeometry();
    const places = new THREE.BufferAttribute(new Float32Array(corners.count * 3), 3), colours = new Float32Array(corners.count * 3);
    places.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < corners.count; i++) { C.setRGB(corners.colours[i * 3], corners.colours[i * 3 + 1], corners.colours[i * 3 + 2], THREE.SRGBColorSpace); C.toArray(colours, i * 3); }      // the file's colours are as a screen shows them
    geometry.setAttribute('position', places); geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 1.6);       // a figure is at most 1 m wide, 2 m tall and 2 m long, about where it stands: this holds all of that
    const mesh = new THREE.Mesh(geometry, v.self ? ownMaterial : wornMaterial);
    if (v.self) overAll(mesh, 0);
    mesh.matrixAutoUpdate = false; mesh.layers.set(1); mesh.receiveShadow = true; scene.add(mesh);
    return { mesh, corners, places, avatar: v.avatar };
  }
  function takeOff(id) { const w = worn.get(id); w.mesh.geometry.dispose(); scene.remove(w.mesh); worn.delete(id); }

  drawVisitors = (list, dt = 0) => {
    const n = Math.min(list.length, VISITOR_MAX), kept = new Set();
    let plain = 0, shaded = 0, ownIsPlain = false;         // how many are drawn as the palace's own figure, how many wearers have their shade, and whether the visitor's own is the palace's
    let framed = null;                                     // the square round the visitor's own figure, while they are shown it
    camera.updateMatrixWorld(); inView.setFromProjectionMatrix(viewMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (let i = 0; i < n; i++) {
      const v = list[i];
      if (v.self) framed = v.square || null;
      R.setFromAxisAngle(UP, v.yaw + PI);                  // a figure faces +z; a visitor's heading is the way their camera looks, which is -z
      if (v.avatar) {
        // Nobody out of view is worked out: that is most of what a crowd costs. Their movement waits where it was.
        if (!inView.intersectsSphere(round.set(at.set(v.x, v.y + 1, v.z), 1.6))) { const w = worn.get(v.id); if (w) { w.mesh.visible = false; kept.add(v.id); } continue; }
        const points = v.avatar.step(v.speed, dt);         // null if the figure cannot be worked out: then they are drawn as anyone is
        if (points) {
          let w = worn.get(v.id);
          if (w && w.avatar !== v.avatar) { takeOff(v.id); w = null; }       // they have changed into another figure
          if (!w) worn.set(v.id, w = wear(v));
          w.corners.lay(points, w.places.array); w.places.needsUpdate = true;
          w.mesh.matrix.compose(at.set(v.x, v.y, v.z), R, S.set(1, 1, 1));       // not scaled by s and tall: it is already the size it is allowed
          w.mesh.matrixWorldNeedsUpdate = true; w.mesh.visible = true; kept.add(v.id);
          if (!v.self) wornShade.setMatrixAt(shaded++, w.mesh.matrix);
          continue;
        }
      }
      M4.compose(at.set(v.x, v.y + v.bob, v.z), R, S.set(v.s, v.s * v.tall, v.s));
      if (v.self) {                                        // the visitor's own, in the palace's coat under their own parasol
        for (const part of ownPlain) { part.matrix.copy(part === ownPlain[2] ? headAt(M4, v.pitch) : M4); part.matrixWorldNeedsUpdate = true; }
        ownPlain[0].material.color.setRGB(v.coat[0], v.coat[1], v.coat[2]); ownPlain[1].material.color.set(v.colour); ownPlain[2].material.color.copy(ownPlain[0].material.color); ownIsPlain = true;
        continue;
      }
      figures.setMatrixAt(plain, M4); parasols.setMatrixAt(plain, M4); heads.setMatrixAt(plain, headAt(M4, v.pitch));
      shade.setMatrixAt(plain, M4.compose(at.set(v.x, v.y, v.z), R, S.set(v.s, 1, v.s)));
      figures.setColorAt(plain, C.setRGB(v.coat[0], v.coat[1], v.coat[2])); heads.setColorAt(plain, C); parasols.setColorAt(plain, C.set(v.colour));       // the head takes the coat's tint, as it did when it was part of the figure
      plain++;
    }
    for (const id of [...worn.keys()]) if (!kept.has(id)) takeOff(id);       // gone, or no longer wearing it
    figures.count = heads.count = parasols.count = shade.count = plain; wornShade.count = shaded;
    if (plain) for (const mesh of [figures, heads, parasols, shade]) { mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; }
    if (shaded) wornShade.instanceMatrix.needsUpdate = true;
    for (const part of ownPlain) part.visible = ownIsPlain;
    wash.visible = !!framed;
    if (framed) { const corners = wash.geometry.attributes.position; framed.forEach((c, i) => corners.setXYZ(i, c[0], c[1], c[2])); corners.needsUpdate = true; }
    return n;
  };
}

// --- everything else ---------------------------------------------------------------
// Who is here, their names and what they say, the name box and the chat: the shared code in wwwad-visitors.js in wwwad-core.
const net = wwwadVisitors({
  url: tour ? null : TEST && TEST.server !== undefined ? TEST.server || null : wwwadServerUrl(),       // a tour is walked alone (82-tour.js); a test can name a server, or say there is none
  camera, view: canvas, headHeight: 2.5,
  me: () => [P.x, P.gy, P.z, P.yaw, P.pitch],              // where this visitor is, and the way they look: round, and up or down
  draw: (list, dt) => drawVisitors(list, dt),
  self: true,                                              // while the You panel is open, the list has the visitor's own figure in it too, marked v.self, for them to see
  // The view is from the eyes of whatever the others see this visitor as. In a figure of their own (a cat, say) it is from
  // that figure's eyes, and the body is as long as the figure is. In the palace's own figure it is from that figure's eyes as
  // it is drawn for them: each visitor's is a little larger or smaller than the next one's (v.s and v.tall), and `drawn` is theirs.
  worn: (figure, drawn) => walker.setBody(figure ? { eye: figure.eyes, fore: figure.fore, aft: figure.aft } : { eye: EYES * drawn.s * drawn.tall }),
  dress(v, n) { v.coat = COATS[n % COATS.length]; },
  ...((el) => ({ labels: el('labels'), who: el('who'), nameBox: el('name'), swatchRow: el('swatches'), chat: el('chat') }))((id) => document.getElementById(id)),       // the page's elements
  privacy: 'https://wwwad.gpjt.dev/privacy.html',          // what these sites keep, log and send: a "Privacy" link, last in the row of buttons
  chatOptions: { buttonClass: 'chip',
    onOpen() { keys.clear(); closePlaces(); },      // stop walking while typing
    onClose(byUser) { if (byUser) canvas.focus({ preventScroll: true }); } },                                      // and hand the keys back to walking afterwards
  onJoin() { standAside(); },
  onStatus() { walker.refreshHint(); },                    // while there is a server, the hint says how to chat
});

// With a server answering, do not put an arrival on top of someone: if anyone is within a metre, step up to a metre aside, onto floor that can be stood on.
function standAside() {
  if (!net.joined || (net.state !== 'open' && !net.present)) return;       // a watcher has no body to be in anyone's way
  if (![...net.visitors.values()].some((v) => Math.hypot(v.person.p[0] - P.x, v.person.p[2] - P.z) < 1 && Math.abs(v.person.p[1] - P.gy) < 2)) return;       // and only if someone is standing here already
  for (let tries = 0; tries < 10; tries++) {
    const a = Math.random() * TAU, r = 0.4 + Math.random() * 0.6, [x, z] = resolve(P.x + Math.cos(a) * r, P.z + Math.sin(a) * r, P.gy), g = groundAt(x, z, P.gy);
    if (Math.abs(g - P.gy) < 0.3 && Math.hypot(x - P.x, z - P.z) < 1.2) { P.x = x; P.z = z; P.gy = P.y = g; return; }
  }
}
