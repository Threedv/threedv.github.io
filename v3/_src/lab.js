import { puppy } from "./puppy.js";

export function lab({
  T,
  scene,
  put,
  group,
  box,
  disk,
  mesh,
  plane,
  mat,
  flat,
  texture,
  decal,
  glow,
}) {
  const { PI, sin, cos } = Math,
    half = PI / 2;
  const shell = group(scene),
    stage = group(scene),
    sides = [-1, 1];
  scene.background = new T.Color(0x071324);
  scene.fog = new T.FogExp2(0x091932, 0.044);
  const carbon = mat(0x101927, 0.38, 0.42),
    steel = mat(0x40566c, 0.31, 0.48),
    enamel = mat(0xc4d8e0, 0.27, 0.24),
    slate = mat(0x24364b, 0.46, 0.32),
    copper = mat(0xef7939, 0.34, 0.24),
    ice = flat(0xcfffff),
    amber = flat(0xffad55),
    blue = flat(0x3996bc),
    signal = flat(0x56faff);
  put(scene, new T.HemisphereLight(0xbadfff, 0x7560ad, 1.36));
  const lamp = (x, y, z, c, p, r) =>
    put(scene, new T.PointLight(c, p, r, 1.7), x, y, z);
  const projector = lamp(0, 1.15, 0.28, 0x29edff, 5, 4.8);
  lamp(0, 3.55, 1.8, 0xc4edff, 19, 7);
  const ring = (p, m, r, t, y, arc = 2 * PI) => {
    const o = mesh(p, new T.TorusGeometry(r, t, 8, 96, arc), m, 0, y, 0);
    o.rotation.x = -half;
    return o;
  };
  // Batch the repeating architectural details, including the radial graduations.
  function repeat(p, m, n, layout) {
    const batch = put(p, new T.InstancedMesh(new T.BoxGeometry(), m, n));
    const unit = new T.Object3D();
    for (let i = 0; i < n; i++) {
      layout(unit, i);
      unit.updateMatrix();
      batch.setMatrixAt(i, unit.matrix);
    }
  }
  function ticks(p, m, n, r, y, len) {
    repeat(p, m, n, (u, i) => {
      const a = (2 * PI * i) / n;
      u.rotation.y = a;
      u.position.set(r * sin(a), y, r * cos(a));
      u.scale.set(0.014, 0.011, i % 6 ? len * 0.4 : len);
    });
  }
  // A sunk service trench between the raised floor tiles and the tunnel lining.
  box(shell, carbon, 13, 0.25, 12, 0, -0.14, 1);
  repeat(shell, slate, 100, (u, i) => {
    u.scale.set(1.18, 0.08, 0.98);
    u.position.set(((i % 10) - 4.5) * 1.2, -0.04, Math.floor(i / 10) - 3);
  });
  box(shell, carbon, 12, 5, 0.3, 0, 2.35, -3.57);
  box(shell, slate, 12, 0.25, 11, 0, 4.25, 1);
  repeat(shell, steel, 46, (u, i) => {
    u.scale.set(0.055, 4, 0.12);
    u.position.set((i - 22.5) * 0.25, 2, -3.37);
  });
  for (const s of sides) {
    lamp(s * 3, 2.55, -1.85, s < 0 ? 0x4abfff : 0xff9451, 12, 5.4);
    box(shell, carbon, 0.32, 4.4, 11, s * 5.35, 2, 1);
    for (const z of [-3, -0.6, 1.8, 4.2]) {
      const rib = group(shell, 0, 0, z);
      box(rib, steel, 0.44, 3, 0.38, s * 4.94, 1.5, 0, 0.055);
      box(rib, steel, 0.44, 1.68, 0.38, s * 4.42, 3.4, 0, 0.045).rotation.z =
        s * 0.785;
      box(rib, slate, 4.14, 0.32, 0.4, s * 2, 3.99, 0, 0.04);
      box(rib, ice, 1.88, 0.045, 0.15, s * 2.69, 3.814, 0);
      box(rib, ice, 0.048, 1.19, 0.14, s * 4.24, 3.22, 0).rotation.z =
        s * 0.785;
      box(rib, amber, 0.04, 1.56, 0.12, s * 4.7, 1.65, 0);
      glow(rib, s * 4.19, 3.19, 0.15, 1.65, 0x70ddff, 0.22);
    }
    for (let i = 0; i < 3; i++) {
      const x = s * (3.87 + i * 0.25);
      disk(shell, i === 1 ? copper : steel, 0.093, 4, x, 2, -2.73);
      for (const y of [0.4, 2.84, 3.5])
        disk(shell, carbon, 0.116, 0.1, x, y, -2.73);
    }
    box(shell, carbon, 0.38, 4, 0.48, s * 2.08, 2, -2.99, 0.06);
    box(shell, ice, 0.056, 2.77, 0.04, s * 2.08, 1.98, -2.73);
    glow(shell, s * 2.08, 2, -2.68, 2, 0x45ccff, 0.24);
    box(shell, steel, 0.22, 0.055, 7, s * 1.73, 0.017, 0.62);
    box(shell, blue, 0.032, 0.015, 7, s * 1.73, 0.05, 0.62);
    repeat(shell, amber, 16, (u, i) => {
      u.position.set(s * 1.88, 0.008, i * 0.38 - 1.85);
      u.rotation.y = s * 0.47;
      u.scale.set(0.1, 0.012, 0.046);
    });
  }
  // Circular pressure door, inset behind the projection well.
  const door = group(shell, 0, 1.55, -2.96);
  door.rotation.x = half;
  disk(door, carbon, 1.82, 0.24, 0, 0, 0);
  disk(door, slate, 1.56, 0.04, 0, 0.13, 0);
  ring(door, steel, 1.69, 0.084, 0.12);
  ring(door, blue, 1.52, 0.015, 0.16);
  ticks(door, steel, 120, 1.42, 0.157, 0.13);
  for (const s of sides) {
    const arc = ring(door, ice, 1.61, 0.021, 0.15, 1.02);
    arc.rotation.order = "YXZ";
    arc.rotation.y = (s < 0 ? PI : 0) - 0.51;
  }
  box(shell, carbon, 3.74, 0.63, 0.15, 0, 3.05, -2.56, 0.06);
  decal(
    shell,
    texture(1536, 240, (c) => {
      c.textAlign = "center";
      c.fillStyle = "#e0fcff";
      c.font = "bold 115px sans-serif";
      c.fillText("ANIMAL MOTION LAB", 768, 125, 1440);
      c.fillStyle = "#6bf2fa";
      c.font = "bold 41px monospace";
      c.fillText("B 0 3    /    K I N E M A T I C S    •    0 1", 768, 204);
    }),
    3.52,
    0.55,
    0,
    3.05,
    -2.47,
  );

  // Suspended optical array and matching segmented turntable.
  for (const s of sides) disk(stage, steel, 0.034, 0.89, s * 1.22, 3.72, -0.22);
  ring(stage, carbon, 1.24, 0.118, 3.35);
  ring(stage, ice, 1.24, 0.042, 3.244);
  ring(stage, signal, 1.08, 0.013, 3.31);
  for (const [m, r, h, y] of [
    [carbon, 1.54, 0.16, 0.08],
    [steel, 1.45, 0.09, 0.195],
    [signal, 1.38, 0.045, 0.26],
    [carbon, 1.42, 0.12, 0.34],
    [slate, 1.34, 0.045, 0.42],
    [carbon, 1.08, 0.03, 0.45],
  ])
    disk(stage, m, r, h, 0, y, 0);
  ring(stage, signal, 1.09, 0.014, 0.468);
  ring(stage, blue, 0.81, 0.009, 0.468);
  const dial = group(stage);
  ticks(dial, ice, 120, 1.21, 0.45, 0.15);
  ticks(dial, blue, 60, 0.9, 0.48, 0.085);
  const aura = glow(stage, 0, 1.38, -0.84, 3.85, 0x00ccff, 0.5);
  glow(stage, 0, 0.55, 0.03, 1.96, 0x00caff, 0.48);
  const sweep = ring(stage, signal, 0.94, 0.007, 1);
  const motes = new Float32Array(540);
  for (let i = 0; i < 180; i++) {
    const a = i * 2.4,
      r = 0.54 + (0.49 * ((i * 31) % 97)) / 97;
    motes.set([r * sin(a), 0, r * cos(a)], i * 3);
  }
  const dust = new T.BufferGeometry();
  dust.setAttribute("position", new T.BufferAttribute(motes, 3));
  const sparks = new T.PointsMaterial({
    size: 0.015,
    transparent: true,
    opacity: 0.71,
    depthWrite: false,
  });
  const cloud = put(stage, new T.Points(dust, sparks));
  cloud.frustumCulled = false;

  // Preserve the sculpted coat markings and facial features in all three passes.
  const dog = puppy(),
    clock = { value: 0 },
    cut = { value: 0 },
    mode = { value: 0 };
  put(stage, dog.root, 0, 0.61, 0);
  dog.root.scale.setScalar(1.36);
  const shaders = new Map();
  dog.root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = false;
    const m = o.material;
    if (!shaders.has(m))
      shaders.set(
        m,
        new T.ShaderMaterial({
          uniforms: { clock, cut, mode, coat: { value: m.color } },
          vertexColors: m.vertexColors,
          transparent: true,
          depthWrite: true,
          vertexShader: `varying vec3 vN,vP,vCoat; uniform vec3 coat;
        void main(){
          vCoat=coat;
          #ifdef USE_COLOR
            vCoat*=color;
          #endif
          vN=normalize(normalMatrix*normal);
          vP=(modelMatrix*vec4(position,1.)).xyz;
          gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
        }`,
          fragmentShader: `varying vec3 vN,vP,vCoat; uniform float clock,cut,mode;
        void main(){
          vec3 n=normalize(vN);
          float edge=pow(1.-abs(n.z),2.);
          float ink=smoothstep(.04,.34,vCoat.r);
          float level=dot(vCoat,vec3(.29,.59,.12));
          float light=.68+.32*dot(n,normalize(vec3(-.4,.7,.6)));
          vec3 c=mix(vec3(.006,.2,.64),vec3(.57,1.,1.),level)*light;
          if(mode>.5 && mode<1.5){
            vec3 p=vP*13.;
            vec3 d=abs(fract(p-.5)-.5)/max(fwidth(p),vec3(.001));
            float grid=1.-min(1.,min(d.x,min(d.y,d.z)));
            c=vec3(.54,.28,1.)*(.13+.45*level+.78*grid);
          } else if(mode>1.5){
            float heat=clamp(level*.66+.46*light+.09*sin(clock*3.+vP.y*5.),0.,1.);
            c=mix(vec3(.16,.015,.44),vec3(1.,.06,.01),smoothstep(.18,.63,heat));
            c=mix(c,vec3(1.,.97,.21),smoothstep(.62,1.,heat));
          }
          float band=1.-smoothstep(.0,.064,abs(vP.y-cut));
          c*=.87+.13*sin(vP.y*182.-clock*6.);
          c=mix(vec3(.004,.012,.037),c,ink)+edge*.66+band*.6;
          gl_FragColor=vec4(c,.94);
          #include <colorspace_fragment>
        }`,
        }),
      );
    o.material = shaders.get(m);
  });

  // Contour pass: sample actual ear-tip motion in 3D, not a second animation.
  const head = dog.root.children.find(o => o.isGroup && o.position.y > .7);
  const ears = head?.children.filter(o => o.isGroup && o.position.y > .2) ?? [];
  const tracks = ears.map(ear => {
    const geometry = new T.BufferGeometry();
    const points = new T.BufferAttribute(new Float32Array(32 * 3), 3);
    geometry.setAttribute("position", points);
    const fade = [];
    for (let i = 0; i < points.count; i++) {
      const k = (1 - i / points.count) ** 2;
      fade.push(.52 * k, .86 * k, k);
    }
    geometry.setAttribute("color", new T.Float32BufferAttribute(fade, 3));
    const line = put(scene, new T.Line(geometry, new T.LineBasicMaterial({
      vertexColors: true, transparent: true, depthWrite: false,
      blending: T.AdditiveBlending,
    })));
    line.frustumCulled = false;
    const pin = mesh(scene, new T.OctahedronGeometry(.032), flat(0xffdc92));
    pin.castShadow = pin.receiveShadow = false;
    return { ear, points, line, pin };
  });
  let sampled = -1;

  // Servo shoulders, articulated forearms and gimballed stereo cameras.
  const arms = [];
  function bearing(p, r) {
    for (const [m, k, z] of [
      [carbon, 1, 0],
      [enamel, 0.83, 0.145],
      [steel, 0.57, 0.19],
      [signal, 0.32, 0.213],
    ])
      disk(p, m, r * k, z ? 0.048 : 0.28, 0, 0, z).rotation.x = half;
  }
  for (const s of sides) {
    const mount = group(scene, s * 2.23, 0, -0.55);
    disk(mount, carbon, 0.47, 0.22, 0, 0.11, 0);
    disk(mount, copper, 0.36, 0.1, 0, 0.26, 0);
    disk(mount, steel, 0.28, 0.4, 0, 0.49, 0);
    const shoulder = group(mount, 0, 0.7, 0),
      elbow = group(shoulder, 0, 1.05, 0),
      wrist = group(elbow, 0, 1.08, 0);
    for (const p of [shoulder, elbow]) {
      bearing(p, 0.245);
      box(p, enamel, 0.31, 0.92, 0.245, 0, 0.53, 0, 0.07);
      box(p, slate, 0.14, 0.55, 0.034, 0, 0.53, 0.122, 0.015);
      box(p, amber, 0.037, 0.34, 0.012, 0, 0.53, 0.142);
      disk(p, steel, 0.038, 0.89, s * 0.211, 0.54, 0);
      disk(p, copper, 0.067, 0.41, s * 0.211, 0.33, 0);
    }
    bearing(wrist, 0.154);
    box(wrist, steel, 0.38, 0.29, 0.38, 0, 0.17, 0, 0.07);
    disk(wrist, carbon, 0.15, 0.2, 0, 0.37, 0);
    disk(wrist, signal, 0.118, 0.035, 0, 0.48, 0);
    glow(wrist, 0, 0.51, 0.03, 0.58, 0x55ffff, 0.45);
    arms.push({ s, shoulder, elbow, wrist });
  }
  const modes = ["HOLOGRAM", "CONTOUR", "THERMAL"],
    colors = [0x56faff, 0xc199ff, 0xff9647];
  function consolePanel(s) {
    const p = group(scene, s * 2.53, 0.88, 1.02);
    p.rotation.y = -s * 0.36;
    box(p, carbon, 1.46, 0.16, 0.83, 0, -0.22, 0, 0.06);
    box(p, steel, 1.19, 0.62, 0.57, 0, -0.55, 0, 0.045);
    for (let i = 0; i < 4; i++)
      box(p, carbon, 0.82, 0.03, 0.04, 0, -0.41 - i * 0.084, 0.29);
    const face = group(p, 0, 0.15, -0.09);
    face.rotation.x = -0.24;
    box(face, slate, 1.38, 0.77, 0.14, 0, 0, 0, 0.045);
    const screen = plane(face, flat(0xffffff), 1.26, 0.65, 0, 0, 0.074);
    const maps = modes.map((name, k) =>
      texture(768, 396, (c) => {
        const hue = "#" + colors[k].toString(16);
        c.fillStyle = "#071422";
        c.fillRect(0, 0, 768, 396);
        c.fillStyle = hue;
        c.font = "bold 28px monospace";
        c.fillText(
          s < 0 ? "01   /   SCAN MODE" : "02   /   MOTION DATA",
          34,
          54,
        );
        c.fillStyle = "#ecffff";
        c.font = "bold 68px sans-serif";
        c.fillText(s < 0 ? name + "  ›" : "RESEARCH  ↗", 31, 138);
        for (let x = 35; x < 742; x += 24)
          for (let y = 174; y < 365; y += 24) {
            c.fillStyle = "#366079";
            c.fillRect(x, y, 3, 3);
          }
        for (let i = 0; i < 3; i++) {
          c.beginPath();
          c.lineWidth = 4;
          c.strokeStyle = [hue, "#6fa6ff", "#fafaff"][i];
          for (let x = 34; x < 733; x++)
            c.lineTo(
              x,
              215 +
                i * 51 +
                sin(0.029 * x + i * 2) * 23 +
                sin(x * 0.068 + k) * 12,
            );
          c.stroke();
        }
      }),
    );
    for (let i = 0; i < 7; i++)
      box(
        p,
        i === 0 ? signal : i === 6 ? amber : steel,
        0.123,
        0.039,
        0.12,
        i * 0.167 - 0.5,
        -0.124,
        0.262,
        0.012,
      );
    return { p, screen, maps };
  }
  const left = consolePanel(-1),
    right = consolePanel(1);
  let last = -10;
  function select(k) {
    mode.value = k;
    for (const panel of [left, right])
      panel.screen.material.map = panel.maps[k];
    for (const obj of [signal, projector, sparks, aura.material])
      obj.color.set(colors[k]);
  }
  select(0);
  function toggle() {
    select((mode.value + 1) % 3);
    last = clock.value;
  }
  function update(t, dx = 0, dy = 0) {
    clock.value = t;
    dog.update(
      t,
      dx + 0.26 * sin(t * 0.91),
      dy + 0.12 * cos(t * 1.4),
      t - last,
    );
    dog.root.position.y = 0.61 + 0.037 * sin(t * 2.1);
    dog.root.rotation.y = 0.24 * sin(t * 0.73);
    for (const { ear, points, line, pin } of tracks) {
      line.visible = pin.visible = mode.value === 1;
      if (!line.visible) continue;
      ear.localToWorld(pin.position.set(0, .298, .04));
      if (t - sampled > .2 || t < sampled) {
        for (let i = 0; i < points.count; i++) pin.position.toArray(points.array, i * 3);
      } else if (t - sampled >= .04) points.array.copyWithin(3, 0);
      pin.position.toArray(points.array);
      points.needsUpdate = true;
    }
    if (mode.value !== 1) sampled = -1;
    else if (t - sampled >= .04 || t < sampled) sampled = t;
    dial.rotation.y = 0.19 * t;
    sweep.position.y = cut.value = 1.52 - 0.99 * cos(t * 1.58);
    projector.intensity = 4.6 + 0.65 * sin(t * 3);
    for (let i = 0; i < 180; i++)
      motes[3 * i + 1] = 0.5 + ((i * 0.719 + t * 0.44) % 2.22);
    dust.attributes.position.needsUpdate = true;
    cloud.rotation.y = t * 0.17;
    for (const { s, shoulder, elbow, wrist } of arms) {
      shoulder.rotation.z = -s * (0.51 + 0.13 * sin(t * 0.84 + s));
      elbow.rotation.z = s * (1.62 + 0.14 * sin(t * 1.58 + s));
      wrist.rotation.z =
        s * (1.95 + 0.22 * cos(t * 1.58)) -
        shoulder.rotation.z -
        elbow.rotation.z;
    }
  }
  update(0);
  return {
    update,
    targets: [
      [dog.root, "Switch scan", toggle, [0, 1.6, 0]],
      [left.p, "Scan mode", toggle, [-2.53, 1.03, 1]],
      [right.p, "Research", () => window.show("work"), [2.53, 1.03, 1]],
    ],
  };
}
