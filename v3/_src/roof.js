// The night cartographer's terrace. The host owns the sea and the camera.
export function roof({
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
  oak,
  brass,
  ink,
  ivory,
  plant,
}) {
  const targets = [],
    tau = Math.PI * 2;
  const bronze = mat(0x86502e, 0.32, 0.42),
    blue = mat(0x123044, 0.24, 0.3),
    iron = mat(0x172131, 0.42, 0.24),
    gold = mat(0xffcd78, 0.26, 0.38),
    wood = oak.clone(),
    light = flat(0xffedbc);
  wood.color.setHex(0x6a5862);
  const hoop = (p, m, r, w, x, y, z) =>
    mesh(p, new T.TorusGeometry(r, w, 8, 64), m, x, y, z);
  const turn = (p, m, points) =>
    mesh(
      p,
      new T.LatheGeometry(
        points.map(([r, y]) => new T.Vector2(r, y)),
        64,
      ),
      m,
      0,
      0,
      0,
    );
  const rod = (p, m, a, b, r) => {
    const v = new T.Vector3(...a),
      d = new T.Vector3(...b).sub(v);
    const part = mesh(
      p,
      new T.CylinderGeometry(r, r, d.length(), 12),
      m,
      ...v.addScaledVector(d, 0.5).toArray(),
    );
    part.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
  };
  put(scene, new T.HemisphereLight(0xb8d9ff, 0xb4898f, 1.12));
  put(scene, new T.DirectionalLight(0x91ddff, 2.15), 3, 5, -4);
  put(scene, new T.DirectionalLight(0xffd1a2, 1.15), -4, 3, 4);
  const shade = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#050617ef");
    g.addColorStop(0.42, "#050617a0");
    g.addColorStop(1, "#05061700");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  function shadow(p, x, z, w, d, y = 0.005) {
    const s = decal(p, shade, w, d, x, y, z);
    s.rotation.x = -Math.PI / 2;
    s.material.depthWrite = false;
  }
  // A low, open balustrade keeps the moon's path visible.
  for (let i = 0; i < 13; i++)
    box(scene, wood, 15, 0.12, 0.393, 0, -0.061, -1.8 + i * 0.4, 0.008);
  box(scene, iron, 15, 0.21, 0.31, 0, 0.102, -1.85, 0.018);
  box(scene, bronze, 15, 0.038, 0.33, 0, 0.217, -1.85, 0.009);
  for (const y of [0.41, 0.67]) box(scene, iron, 15, 0.022, 0.022, 0, y, -1.85);
  box(scene, iron, 15, 0.08, 0.115, 0, 0.89, -1.85, 0.018);
  box(scene, brass, 15, 0.017, 0.12, 0, 0.932, -1.85);
  for (let i = -3; i <= 3; i++) {
    const x = 0.46 + 2.12 * i;
    box(scene, iron, 0.088, 0.83, 0.088, x, 0.58, -1.85, 0.012);
    for (const y of [0.275, 0.81])
      disk(scene, brass, 0.075, 0.048, x, y, -1.85);
    disk(scene, bronze, 0.087, 0.044, x, 0.96, -1.85);
  }
  const lamps = [];
  function lamp(x, y, z, scale) {
    const p = group(scene, x, y, z);
    p.scale.setScalar(scale);
    turn(p, bronze, [
      [0, 0],
      [0.16, 0],
      [0.16, 0.04],
      [0.13, 0.065],
      [0.14, 0.105],
      [0, 0.105],
    ]);
    disk(p, light, 0.11, 0.28, 0, 0.24, 0);
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        rod(
          p,
          bronze,
          [s * 0.09, 0.08, t * 0.09],
          [s * 0.09, 0.4, t * 0.09],
          0.011,
        );
    turn(p, blue, [
      [0, 0.37],
      [0.16, 0.37],
      [0.16, 0.397],
      [0.065, 0.474],
      [0.053, 0.52],
      [0, 0.52],
    ]);
    disk(p, brass, 0.164, 0.016, 0, 0.4, 0);
    hoop(p, brass, 0.068, 0.009, 0, 0.575, 0);
    lamps.push(glow(p, 0, 0.25, 0.145, 1.34, 0xff943b, 0.56));
    put(
      scene,
      new T.PointLight(0xff9d45, 2.4 * scale, 3.7, 2),
      x,
      y + 0.29 * scale,
      z + 0.17 * scale,
    );
  }
  lamp(-1.66, 0.982, -1.85, 0.84);
  lamp(2.58, 0.982, -1.85, 0.84);
  lamp(0.91, 0, 0.85, 1.08);
  shadow(scene, 0.91, 0.85, 0.65, 0.52);
  for (const [x, z, s] of [
    [-2.85, 0.02, 0.84],
    [3.12, 0.09, 0.72],
    [3.56, 0.48, 0.44],
  ]) {
    put(scene, plant(), x, 0, z).scale.setScalar(s);
    shadow(scene, x, z, 1.5 * s, 1.2 * s);
  }
  // A field atlas and tea on a travelling case.
  const chest = group(scene, 1.98, 0, 0.28);
  chest.rotation.y = -0.26;
  shadow(chest, 0, 0, 2.45, 1.51);
  box(chest, blue, 1.27, 0.5, 0.76, 0, 0.26, 0, 0.055);
  box(chest, oak, 1.31, 0.105, 0.8, 0, 0.554, 0, 0.03);
  for (const x of [-0.46, 0.46]) {
    box(chest, bronze, 0.078, 0.6, 0.79, x, 0.31, 0, 0.016);
    box(chest, brass, 0.101, 0.13, 0.035, x, 0.45, 0.41, 0.012);
    box(chest, ink, 0.061, 0.056, 0.016, x, 0.46, 0.43);
  }
  const atlas = group(chest, -0.18, 0.646, 0);
  atlas.rotation.y = 0.19;
  box(atlas, bronze, 0.74, 0.064, 0.54, 0, 0, 0, 0.013);
  box(atlas, ivory, 0.71, 0.052, 0.52, 0, 0.036, 0, 0.01);
  const chart = texture(512, 384, (c) => {
    c.fillStyle = "#163451";
    c.fillRect(0, 0, 512, 384);
    c.strokeStyle = "#e7bb78";
    c.strokeRect(9, 9, 494, 366);
    c.translate(256, 192);
    for (let i = 1; i < 6; i++) {
      c.beginPath();
      c.arc(0, 0, i * 32, 0, tau);
      c.stroke();
    }
    for (let i = 0; i < 12; i++) {
      c.rotate(tau / 12);
      c.fillStyle = "#ddb879";
      c.fillRect(0, 0, 1, 160);
    }
    c.fillStyle = "#fff4ce";
    for (let i = 0; i < 180; i++)
      c.fillRect(
        Math.sin(i * 27) * 231,
        Math.cos(i * i) * 163,
        (i % 4) + 1,
        (i % 4) + 1,
      );
  });
  decal(atlas, chart, 0.7, 0.51, 0, 0.064, 0).rotation.x = -Math.PI / 2;
  shadow(chest, 0.386, 0.05, 0.46, 0.42, 0.609);
  const cup = group(chest, 0.386, 0.607, 0.05);
  turn(cup, ivory, [
    [0, 0],
    [0.097, 0],
    [0.12, 0.2],
    [0.12, 0.218],
    [0.105, 0.218],
    [0.105, 0.18],
    [0, 0.18],
  ]);
  disk(cup, mat(0x361913, 0.14), 0.106, 0.008, 0, 0.191, 0);
  hoop(cup, ivory, 0.067, 0.016, 0.13, 0.114, 0);

  const scope = group(scene, -0.43, 0, 0.28);
  scope.name = "Meridian refractor";
  shadow(scope, 0, 0, 2.6, 2.15);
  const compass = texture(1024, 1024, (c) => {
    c.translate(512, 512);
    c.strokeStyle = "#dea662";
    c.fillStyle = "#ffda95";
    for (const r of [249, 259, 420, 465, 482]) {
      c.lineWidth = r === 465 ? 5 : 2;
      c.beginPath();
      c.arc(0, 0, r, 0, tau);
      c.stroke();
    }
    for (let i = 0; i < 120; i++) {
      c.fillRect(-1.4, 425, 2.8, i % 5 ? 13 : 31);
      c.rotate(tau / 120);
    }
    c.font = "38px Georgia";
    c.textAlign = "center";
    for (let i = 0; i < 8; i++) {
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(-42, -87);
      c.lineTo(0, i % 2 ? -257 : -345);
      c.closePath();
      c.fill();
      c.lineTo(42, -87);
      c.lineTo(0, i % 2 ? -257 : -345);
      c.stroke();
      if (!(i % 2)) c.fillText("NESW"[i / 2], 0, -365);
      c.rotate(tau / 8);
    }
  });
  disk(scope, bronze, 1.13, 0.033, 0, 0.017, 0);
  disk(scope, blue, 1.11, 0.012, 0, 0.036, 0);
  const rose = decal(scope, compass, 2.21, 2.21, 0, 0.044, 0);
  rose.rotation.x = -Math.PI / 2;
  rose.material.opacity = 0.78;
  shadow(scope, 0, 0, 1.96, 1.96, 0.047);
  for (let i = 0; i < 3; i++) {
    const leg = group(scope);
    leg.rotation.y = 0.39 + (i * tau) / 3;
    shadow(leg, 0, 0.82, 0.39, 0.42, 0.049);
    const beam = group(leg, 0, 1.27, 0.111);
    beam.rotation.x = -0.53;
    for (const x of [-0.05, 0.05])
      box(beam, oak, 0.065, 1.01, 0.086, x, -0.51, 0, 0.012);
    box(beam, bronze, 0.08, 0.67, 0.074, 0, -1.047, 0, 0.008);
    for (const y of [-0.09, -0.78, -0.96])
      box(beam, brass, 0.18, 0.055, 0.105, 0, y, 0, 0.009);
    disk(beam, iron, 0.068, 0.087, 0, -1.365, 0);
    disk(beam, gold, 0.053, 0.028, 0, -1.306, 0);
    rod(leg, brass, [0, 0.63, 0], [0, 0.53, 0.55], 0.014);
  }
  disk(scope, blue, 0.31, 0.035, 0, 0.621, 0);
  disk(scope, brass, 0.316, 0.013, 0, 0.639, 0);
  turn(scope, bronze, [
    [0, 1.205],
    [0.204, 1.205],
    [0.226, 1.257],
    [0.226, 1.31],
    [0.14, 1.342],
    [0.14, 1.48],
    [0, 1.48],
  ]);
  disk(scope, gold, 0.23, 0.024, 0, 1.306, 0);
  const fork = group(scope, 0, 1.755, 0),
    tube = group(fork);
  disk(fork, blue, 0.26, 0.09, 0, -0.33, 0);
  for (const s of [-1, 1]) {
    box(fork, blue, 0.058, 0.37, 0.126, s * 0.218, -0.156, 0, 0.022);
    for (const [x, r, h, m] of [
      [0.226, 0.114, 0.105, brass],
      [0.288, 0.09, 0.027, ink],
      [0.315, 0.058, 0.047, gold],
    ])
      disk(fork, m, r, h, s * x, 0, 0).rotation.z = Math.PI / 2;
  }
  // Optical axis is local +Y, with a recessed doublet and a little finder.
  turn(tube, ivory, [
    [0, -0.59],
    [0.139, -0.59],
    [0.166, -0.51],
    [0.166, 0.66],
    [0.187, 0.74],
    [0, 0.74],
  ]);
  turn(tube, blue, [
    [0, 0.65],
    [0.182, 0.65],
    [0.215, 0.71],
    [0.215, 1.04],
    [0.197, 1.04],
    [0.192, 0.96],
    [0, 0.96],
  ]);
  turn(tube, blue, [
    [0, -0.74],
    [0.091, -0.74],
    [0.158, -0.6],
    [0.168, -0.55],
    [0, -0.55],
  ]);
  for (const [y, r, h, m] of [
    [-0.97, 0.065, 0.075, ink],
    [-0.924, 0.072, 0.021, gold],
    [-0.864, 0.056, 0.102, blue],
    [-0.781, 0.08, 0.09, brass],
    [-0.596, 0.171, 0.036, brass],
    [-0.51, 0.171, 0.017, gold],
    [-0.22, 0.182, 0.072, blue],
    [0.22, 0.182, 0.072, blue],
    [0.614, 0.174, 0.028, brass],
    [0.717, 0.217, 0.047, brass],
    [0.78, 0.218, 0.011, gold],
    [0.982, 0.218, 0.014, gold],
  ])
    disk(tube, m, r, h, 0, y, 0);
  for (const y of [-0.256, -0.184, 0.184, 0.256])
    disk(tube, brass, 0.184, 0.012, 0, y, 0);
  hoop(tube, gold, 0.206, 0.014, 0, 1.04, 0).rotation.x = Math.PI / 2;
  const glass = mat(0x163552, 0.12, 0.31);
  glass.emissive.setHex(0x104461);
  mesh(tube, new T.SphereGeometry(1, 48, 24), glass, 0, 0.966, 0).scale.set(
    0.194,
    0.036,
    0.194,
  );
  hoop(tube, flat(0x5dcad3), 0.163, 0.003, 0, 0.987, 0).rotation.x =
    Math.PI / 2;
  glow(tube, 0.045, 1.013, 0.07, 0.17, 0x74faff, 0.74);
  for (const y of [-0.41, -0.08])
    rod(tube, brass, [0, y, 0.15], [0, y, 0.255], 0.023);
  disk(tube, blue, 0.043, 0.59, 0, -0.25, 0.257);
  for (const y of [-0.53, -0.405, -0.08, 0.042])
    disk(tube, gold, 0.049, 0.03, 0, y, 0.257);
  disk(tube, bronze, 0.024, 0.36, 0, -0.702, 0).rotation.z = Math.PI / 2;
  for (const s of [-1, 1])
    disk(tube, gold, 0.056, 0.052, 0.18 * s, -0.702, 0).rotation.z =
      Math.PI / 2;

  const stars = [],
    paths = [];
  let selected = -1,
    last = 0,
    yaw = 1.99,
    pitch = 0.54;
  fork.rotation.y = yaw;
  tube.rotation.x = pitch - Math.PI / 2;
  function aim(i) {
    selected = i;
    const { x, y, z } = stars[i].position;
    yaw = Math.atan2(scope.position.x - x, scope.position.z - z);
    pitch = Math.atan2(
      y - fork.position.y,
      Math.hypot(x - scope.position.x, z - scope.position.z),
    );
  }
  targets.push([
    scope,
    "Look through the telescope",
    () => {
      aim((selected + 1) % stars.length);
      window.show("sky");
    },
    [-0.43, 1.76, 0.28],
  ]);
  const flare = texture(256, 256, (c) => {
    c.translate(128, 128);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 128);
    for (const [r, color] of [
      [0, "#ffffff"],
      [0.085, "#ffffff"],
      [0.12, "#cffaff"],
      [0.2, "#8aedffc0"],
      [0.42, "#5abbff48"],
      [1, "#497fff00"],
    ])
      g.addColorStop(r, color);
    c.fillStyle = g;
    c.fillRect(-128, -128, 256, 256);
    c.fillStyle = "#fff8dc";
    for (let j = 0; j < 4; j++) {
      c.beginPath();
      c.moveTo(-8, 0);
      c.lineTo(0, j % 2 ? 65 : 98);
      c.lineTo(8, 0);
      c.fill();
      c.rotate(tau / 4);
    }
  });
  function constellation(entries, edges) {
    const points = entries.map(([x, y, title, body]) => {
      const i = stars.length,
        star = glow(scene, x, y, -4.8, 0.7, 0xffffff, 1);
      star.material.map = flare;
      star.name = title;
      stars.push(star);
      targets.push([
        star,
        title,
        () => {
          aim(i);
          window.question(title, body);
        },
        star.position.toArray(),
      ]);
      return star.position;
    });
    const geometry = new T.BufferGeometry().setFromPoints(
      edges.map((i) => points[i]),
    );
    const lines = new T.LineSegments(
      geometry,
      new T.LineBasicMaterial({
        color: 0x96eaff,
        transparent: true,
        opacity: 0.47,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    scene.add(lines);
    paths.push(lines);
  }
  constellation(
    [
      [
        -4.12,
        3.17,
        "First contact",
        "Do aliens have LLMs? What would a language model learn from a species that speaks in changes of color?",
      ],
      [
        -3.03,
        3.83,
        "The dream",
        "Would you enter a simulation that promised a happy life if you could never wake up to tell anyone?",
      ],
      [
        -1.87,
        3.49,
        "A second self",
        "If a copy of you woke up with all your memories, which of you would have to keep yesterday’s promises?",
      ],
      [
        -0.93,
        4.01,
        "After us",
        "What would a digital civilization keep from Earth if it no longer needed a planet?",
      ],
      [
        -0.36,
        3.21,
        "Borrowed light",
        "Some stars we see may already be gone. When does a thing end if it can still change us?",
      ],
      [
        0.69,
        3.63,
        "The missing line",
        "The stars are real. We drew the lines. How much of a life story works the same way?",
      ],
    ],
    [0, 1, 1, 2, 2, 3, 3, 4, 4, 2, 4, 5],
  );
  constellation(
    [
      [
        1.93,
        3.19,
        "A quiet universe",
        "If we found no other minds in the universe, what would we owe each other?",
      ],
      [
        2.71,
        3.97,
        "The archive",
        "If you could send one ordinary sound into the next millennium, what would it be?",
      ],
      [
        3.82,
        3.63,
        "Deep time",
        "Would a day feel more precious or less precious if you could live for ten thousand years?",
      ],
      [
        4.49,
        2.89,
        "Home port",
        "How far could you travel before home became a time rather than a place?",
      ],
    ],
    [0, 1, 1, 2, 2, 3],
  );
  // A small inclined spiral in the gap between the two charts.
  const galaxy = texture(512, 512, (c) => {
    c.translate(256, 256);
    const haze = c.createRadialGradient(0, 0, 0, 0, 0, 238);
    haze.addColorStop(0, "#fff4ce");
    haze.addColorStop(.12, "#f1daff88");
    haze.addColorStop(.42, "#948aff41");
    haze.addColorStop(1, "#507dff00");
    c.fillStyle = haze;
    c.fillRect(-256, -256, 512, 512);
    for (let i = 1; i < 4600; i++) {
      const r = 232 * Math.sqrt(i / 4600);
      const a = i * Math.PI + 2.8 * Math.log(1 + r / 28) + .38 * Math.sin(i * 2.39);
      const w = 1 + 3 * Math.sin(i * 1.17) ** 2;
      c.globalAlpha = .42 * (1 - r / 232);
      c.fillStyle = i % 7 ? "#86caff" : "#ffe9df";
      c.fillRect(r * Math.cos(a), r * Math.sin(a), w, w);
    }
  });
  const spiral = decal(scene, galaxy, 1.65, .56, .45, 3.79, -5.6);
  spiral.rotation.z = .42;
  spiral.material.opacity = .46;
  const streak = texture(256, 16, (c) => {
    const tail = c.createLinearGradient(0, 0, 256, 0);
    tail.addColorStop(0, "#65acff00");
    tail.addColorStop(.95, "#b7ecffba");
    tail.addColorStop(1, "#ffffff");
    c.fillStyle = tail;
    c.fillRect(0, 6, 255, 4);
    c.beginPath();
    c.arc(249, 8, 7, 0, tau);
    c.fill();
  });
  const meteor = decal(scene, streak, 1.05, .054, 0, 0, -5.35);
  meteor.rotation.z = -.38;
  for (const { material } of [spiral, meteor]) {
    material.depthWrite = false;
    material.blending = T.AdditiveBlending;
  }
  return {
    targets,
    update(t, dx = 0, dy = 0) {
      const phase = (t + 10) % 14;
      meteor.visible = phase < 1;
      if (meteor.visible) {
        meteor.position.x = -2.3 + 3.5 * phase + 1.2 * Math.sin(Math.floor((t + 10) / 14) * 4);
        meteor.position.y = 4.19 - 1.4 * phase;
        meteor.material.opacity = .78 * Math.sin(Math.PI * phase) ** 2;
      }
      const k = 1 - Math.exp(-5 * Math.min(0.1, Math.max(0, t - last)));
      last = t;
      fork.rotation.y +=
        (yaw - (selected < 0 ? dx * 0.09 : 0) - fork.rotation.y) * k;
      tube.rotation.x +=
        (pitch -
          Math.PI / 2 +
          (selected < 0 ? dy * 0.05 : 0) -
          tube.rotation.x) *
        k;
      stars.forEach((s, i) => {
        const pulse = Math.sin(t * 1.65 + i * 2.39);
        s.scale.setScalar(
          (selected === i ? 1.06 : 0.69 + 0.07 * (i % 3)) + 0.045 * pulse,
        );
        s.material.color.setHex(selected === i ? 0xffbd64 : 0xffffff);
        s.material.opacity = 0.91 + 0.085 * pulse;
      });
      paths.forEach(
        (l, i) => (l.material.opacity = 0.45 + 0.09 * Math.sin(t + i)),
      );
      lamps.forEach(
        (l, i) =>
          (l.material.opacity =
            0.55 + 0.024 * Math.sin(4 * t + i) + 0.012 * Math.sin(7 * t)),
      );
    },
  };
}
