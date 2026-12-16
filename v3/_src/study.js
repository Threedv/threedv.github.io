// Local additions only: the monitor, keyboard and cup retain their original hit targets.
export function enrich({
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
  monitor,
  keys,
  mug,
  books,
  lamp,
  cam,
}) {
  const pi = Math.PI,
    tau = pi * 2;
  let seed = 402;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function top(parent, map, w, d, x, y, z) {
    const o = decal(parent, map, w, d, x, y, z);
    o.rotation.x = -pi / 2;
    o.material.depthWrite = false;
    o.raycast = () => {};
    return o;
  }
  function dot(c, x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
  }
  function flecks(c, w, h, n) {
    for (let i = 0; i < n; i++)
      c.fillRect(random() * w, random() * h, 1 + random() * 2, 1);
  }

  // One transparent print pass over the instanced caps, aligned to their local pitch.
  const legends = texture(1536, 448, (c) => {
    const rows = [
      "ESC 1 2 3 4 5 6 7 8 9 0 - = ← DEL",
      "TAB Q W E R T Y U I O P [ ] ↑ \\",
      "⇧ A S D F G H J K L ; ′ ← ↓ →",
      "Z X C V _ _ _ _ _ _ _ B N M ↵",
    ];
    c.textAlign = "center";
    c.textBaseline = "middle";
    rows.forEach((row, j) =>
      row.split(" ").forEach((label, i) => {
        if (label === "_") return;
        c.fillStyle = i === 0 || i === 14 ? "#fff4d4" : "#151e28";
        c.font = `900 ${label.length > 1 ? 32 : 60}px Arial, sans-serif`;
        c.fillText(label, 768 + (i - 7) * 100, 224 + (j - 1.5) * 110 + 3, 71);
      }),
    );
    c.fillStyle = "#72574c";
    c.fillRect(726, 390, 84, 4);
  });
  legends.anisotropy = 8;
  top(keys, legends, 1.98144, 0.57425, 0, 0.1805, 0);
  box(keys, ink, 1.976, 0.006, 0.567, 0, 0.116, 0);
  const leather = texture(1024, 512, (c) => {
    c.beginPath();
    c.roundRect(2, 2, 1020, 508, 36);
    c.fillStyle = "#233639";
    c.fill();
    c.clip();
    c.fillStyle = "#b897612b";
    flecks(c, 1024, 512, 23000);
    c.strokeStyle = "#be9564";
    c.lineWidth = 2;
    c.setLineDash([6, 5]);
    c.beginPath();
    c.roundRect(14, 14, 996, 484, 28);
    c.stroke();
  });
  const pad = top(scene, leather, 2.29, 1.17, -0.21, 0.001, 1.104);
  pad.material = new T.MeshStandardMaterial({
    map: leather,
    roughness: 0.86,
    alphaTest: 0.5,
  });
  pad.receiveShadow = true;
  // A tiny enamel badge on the bottom bezel, clear of video and scan area.
  decal(
    monitor,
    texture(512, 80, (c) => {
      ["#cf5536", "#cb8b39", "#217e80"].forEach((color, i) => {
        c.fillStyle = color;
        c.fillRect(10 + i * 25, 14, 19, 52);
      });
      c.fillStyle = "#403932";
      c.font = "bold 48px monospace";
      c.fillText("MOTION / 04", 100, 58);
    }),
    0.49,
    0.077,
    -0.71,
    0.574,
    0.598,
  );
  const titles = [
    "Animal Locomotion",
    "Multiple View Geometry",
    "The Nature of Light",
    "Field Notes   •   IV",
  ];
  books.children.slice(0, 4).forEach((b, i) => {
    const spine = texture(768, 88, (c) => {
      c.fillStyle = ["#702d23", "#153644", "#685625", "#5d2b26"][i];
      c.fillRect(0, 0, 768, 88);
      c.fillStyle = "#ffe1a0";
      c.font = "bold 44px Georgia,serif";
      c.textAlign = "center";
      c.fillText(titles[i], 384, 59, 590);
      for (const x of [28, 36, 728, 736]) c.fillRect(x, 0, 3, 88);
    });
    decal(b, spine, 1.196, 0.132, 0.015, 0, 0.476);
  });
  box(books.children[2], 0xb64024, 0.068, 0.006, 0.18, -0.34, 0.091, 0.49);

  // Field journal: loose graphite construction lines, two poses and contact marks.
  const journal = group(scene, 1.47, 0, 1.645);
  journal.rotation.y = -0.135;
  box(journal, mat(0x224444), 1.024, 0.039, 0.828, 0, 0.02, 0, 0.014);
  box(journal, ivory, 0.992, 0.035, 0.794, 0, 0.055, 0, 0.007);
  box(journal, 0xcb5227, 0.12, 0.006, 0.111, -0.26, 0.048, 0.438);
  const notes = texture(1000, 800, (c) => {
    c.fillStyle = "#f5e1b6";
    c.fillRect(0, 0, 1000, 800);
    c.fillStyle = "#64351622";
    flecks(c, 1000, 800, 18000);
    for (let x = 58; x < 1000; x += 34)
      for (let y = 32; y < 800; y += 34) dot(c, x, y, 1.8, "#4a616256");
    c.fillStyle = "#b4583d70";
    c.fillRect(82, 0, 2, 800);
    for (let y = 32; y < 800; y += 56) dot(c, 24, y, 9, "#504439");
    const blue = "#233951",
      red = "#b14125";
    c.lineJoin = c.lineCap = "round";
    function draw(path, color = blue, width = 6) {
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke(new Path2D(path));
    }
    function write(s, x, y, size, color = blue) {
      c.font = `${size}px 'Bradley Hand','Segoe Print','Comic Sans MS',cursive`;
      c.fillStyle = color;
      for (const ch of s) {
        c.save();
        c.translate(x, y + random() * 4);
        c.transform(1, random() * 0.09 - 0.065, -0.14, 1, 0, 0);
        c.fillText(ch, 0, 0);
        c.restore();
        x += c.measureText(ch).width;
      }
    }
    write("Animal motion", 115, 106, 82);
    write("01:42", 751, 90, 46, red);
    draw("M111 133 Q345 113 644 122 M123 141 L414 128", red, 5);
    for (let i = 0; i < 2; i++) {
      c.save();
      c.translate(104 + i * 425, 208 + i * 14);
      draw("M1 237 L398 231", "#6e6e69", 3);
      draw(
        "M83 100 Q34 91 4 20 Q46 68 104 65 Q164 46 238 69 L292 16 L295 -19 L322 6 L348 19 L352 38 L390 46 Q390 76 340 79 L282 139 Q264 166 220 142 Q175 123 132 148",
        blue,
        7,
      );
      draw(
        "M308 7 Q269 28 297 64 L323 29 M380 47 l-4 9 M339 69 l25 -3",
        blue,
        5,
      );
      dot(c, 337, 32, 5, blue);
      draw(
        i
          ? "M83 95 Q66 125 127 151 L97 192 L159 224 L136 229 L69 198 L85 160 M209 129 L168 205 L197 221 L224 216 L200 197 L259 150 M116 121 L171 175 L144 203 L189 209 M265 135 L234 170 L304 225 L327 221 L269 164"
          : "M79 89 Q60 123 90 158 L22 205 L12 231 L43 228 L48 212 L127 165 L124 120 M238 128 L297 176 L363 205 L389 204 L367 190 L317 162 L282 133 M110 144 L160 180 L115 212 L151 218 M251 135 L222 182 L263 218 L285 209 L254 184 L282 150",
      );
      draw("M100 108 Q169 85 253 112 L324 44", red, 4);
      for (const [x, y] of [
        [100, 108],
        [253, 112],
        [324, 44],
      ])
        dot(c, x, y, 9, red);
      draw(i ? "M91 244 L194 241 M271 241 L342 238" : "M5 246 L65 244", red, 9);
      c.restore();
    }
    write("push off", 148, 527, 50);
    write("landing ?", 574, 521, 49, red);
    draw(
      "M124 636 Q210 509 308 621 T492 616 T672 607 M121 659 L706 649 M687 636 L711 649 L687 660",
      blue,
      5,
    );
    draw("M301 577 L303 676 M490 580 L491 675", red, 4);
    write("check paw contact!", 120, 748, 55, red);
    draw("M719 712 Q794 689 761 568 M740 596 L761 562 L782 589", red, 5);
  });
  const leaf = top(journal, notes, 0.983, 0.785, 0, 0.074, 0);
  leaf.material = new T.MeshStandardMaterial({
    map: notes,
    roughness: 1,
    color: 0xe4dccf,
  });
  leaf.receiveShadow = true;
  const pen = group(journal, 0.369, 0.103, 0.111);
  pen.rotation.y = -0.29;
  function barrel(m, r1, r2, length, z) {
    mesh(
      pen,
      new T.CylinderGeometry(r1, r2, length, 12),
      m,
      0,
      0,
      z,
    ).rotation.x = pi / 2;
  }
  barrel(mat(0x123338, 0.22), 0.024, 0.028, 0.564, -0.022);
  barrel(brass, 0.003, 0.024, 0.093, 0.306);
  barrel(brass, 0.029, 0.029, 0.028, -0.126);
  barrel(brass, 0.025, 0.025, 0.021, -0.314);
  box(pen, brass, 0.011, 0.009, 0.152, 0, 0.029, -0.23);

  // A pool of crema with small bubbles hugging the rim.
  const coffee = texture(384, 384, (c) => {
    const g = c.createRadialGradient(186, 188, 40, 192, 192, 191);
    ["#241411", "#371c13", "#8f4a21", "#d3914d", "#422113"].forEach(
      (color, i) => g.addColorStop([0, 0.78, 0.92, 0.97, 1][i], color),
    );
    dot(c, 192, 192, 191, g);
    for (let i = 0; i < 310; i++) {
      const a = random() * tau,
        r = 179 - random() ** 3 * (14 + 13 * Math.sin(a * 5));
      dot(
        c,
        192 + r * Math.cos(a),
        192 + r * Math.sin(a),
        1 + random() ** 3 * 5,
        "#fac28296",
      );
    }
    c.lineWidth = 5;
    c.strokeStyle = "#8be7e6a0";
    c.beginPath();
    c.arc(192, 192, 153, 4.7, 5.35);
    c.stroke();
  });
  top(mug, coffee, 0.425, 0.425, 0, 0.479, 0);
  mesh(
    mug,
    new T.TorusGeometry(0.224, 0.011, 6, 48),
    ivory,
    0,
    0.474,
    0,
  ).rotation.x = pi / 2;
  disk(mug, mat(0x713e2c), 0.301, 0.012, 0, 0.004, 0);
  const vapor = texture(64, 256, (c) => {
    const g = c.createLinearGradient(0, 0, 64, 0);
    for (const x of [0, 0.2, 0.5, 0.8, 1])
      g.addColorStop(x, `rgba(255,239,209,${Math.sin(pi * x) ** 4})`);
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 256);
    c.globalCompositeOperation = "destination-in";
    const fade = c.createLinearGradient(0, 0, 0, 256);
    fade.addColorStop(0, "transparent");
    fade.addColorStop(0.76, "white");
    fade.addColorStop(1, "transparent");
    c.fillStyle = fade;
    c.fillRect(0, 0, 64, 256);
  });
  const steam = [0, 1, 2].map((i) => {
    const o = put(
      mug,
      new T.Mesh(
        new T.PlaneGeometry(1, 1, 1, 28),
        new T.MeshBasicMaterial({
          map: vapor,
          transparent: true,
          depthWrite: false,
          opacity: 0.18,
          blending: T.AdditiveBlending,
        }),
      ),
      0,
      0.48,
      0.03 * i,
    );
    o.raycast = () => {};
    return o.geometry.attributes.position;
  });

  // Slats stop above the sightline to the water and the terrace marker.
  const slats = put(
    scene,
    new T.InstancedMesh(new T.BoxGeometry(16, 0.025, 0.205), mat(0x503434), 8),
  );
  const transform = new T.Matrix4();
  for (let i = 0; i < 8; i++)
    slats.setMatrixAt(
      i,
      transform.makeRotationX(0.51).setPosition(0, 3.49 + 0.156 * i, -1.53),
    );
  box(scene, oak, 16, 0.056, 0.161, 0, 3.405, -1.53);
  for (const x of [-4.21, -1.22, 3.27, 5.92])
    box(scene, brass, 0.018, 1.25, 0.019, x, 4.04, -1.413);
  box(scene, ivory, 0.009, 0.93, 0.009, 3.31, 2.95, -1.45);
  mesh(
    scene,
    new T.CylinderGeometry(0.016, 0.038, 0.105, 10),
    brass,
    3.31,
    2.48,
    -1.45,
  );

  // Fixed beads catch a cool horizon highlight. Only the heavy beads slip down the pane.
  const glass = texture(2048, 768, (c) => {
    for (let i = 0; i < 2400; i++) {
      const x = random() * 2048,
        y = random() * 768,
        r = 0.55 + random() ** 5 * 3.4;
      c.save();
      c.translate(x, y);
      c.scale(1, 1 + random() * 0.52);
      dot(c, 0, 0, r, "#00112860");
      dot(c, -r * 0.22, -r * 0.42, r * 0.35, "#e2fbffb0");
      c.strokeStyle = "#8fdcfd90";
      c.lineWidth = r * 0.32;
      c.beginPath();
      c.arc(0, 0, r * 0.78, 0.48, 2.22);
      c.stroke();
      c.restore();
    }
  });
  const pane = decal(scene, glass, 12, 4.5, 0, 2.47, -1.835);
  pane.material.depthWrite = false;
  pane.material.opacity = 0.66;
  const trail = texture(32, 256, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 241);
    g.addColorStop(0, "transparent");
    g.addColorStop(1, "#ace6ff6a");
    c.strokeStyle = g;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(13, 0);
    c.bezierCurveTo(19, 92, 9, 177, 16, 242);
    c.stroke();
    dot(c, 16, 242, 10, "#00182cb0");
    dot(c, 14, 237, 4, "#ffffffca");
    dot(c, 18, 248, 3, "#ace6ff");
  });
  const drops = Array.from({ length: 48 }, () => ({
    x: random() * 12 - 6,
    phase: random(),
    speed: 0.032 + random() * 0.084,
    w: 0.027 + random() * 0.036,
  }));
  const rain = put(
    scene,
    new T.InstancedMesh(
      new T.PlaneGeometry(),
      new T.MeshBasicMaterial({
        map: trail,
        transparent: true,
        depthWrite: false,
        opacity: 0.62,
      }),
      drops.length,
    ),
  );
  rain.frustumCulled = false;
  rain.instanceMatrix.setUsage(T.DynamicDrawUsage);
  function update(t) {
    steam.forEach((p, i) => {
      for (let j = 0; j <= 28; j++) {
        const u = 1 - j / 28,
          phase = 9 * u - t * (1.55 + i * 0.21) + i * 2.1;
        const x =
          (i - 1) * 0.067 +
          (0.018 + 0.084 * u) * Math.sin(phase) +
          0.023 * Math.sin(phase * 1.7);
        const w = 0.042 + u * 0.125,
          y = u * (0.78 + i * 0.098);
        p.setXYZ(2 * j, x - w, y, 0);
        p.setXYZ(2 * j + 1, x + w, y, 0);
      }
      p.needsUpdate = true;
    });
    drops.forEach(({ x, phase, speed, w }, i) => {
      const u = (phase + t * speed) % 1,
        a = t * 2.1 + phase * 60;
      const y = 4.64 - 4.6 * u + speed * 1.98 * Math.sin(a);
      const h = w * (5 - 3 * Math.cos(a));
      rain.setMatrixAt(
        i,
        transform
          .makeScale(w, h, 1)
          .setPosition(x + 0.009 * Math.sin(y * 7 + i), y + 0.44 * h, -1.83),
      );
    });
    rain.instanceMatrix.needsUpdate = true;
  }
  update(0);
  return update;
}
