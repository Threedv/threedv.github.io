import * as T from "three";

const V = T.Vector3,
  pi = Math.PI,
  tau = 2 * pi;
const finish = (color, roughness = 0.4, metalness = 0, extra = {}) =>
  new T.MeshStandardMaterial({ color, roughness, metalness, ...extra });
const enamel = (color, extra = {}) =>
  new T.MeshPhysicalMaterial({
    color,
    roughness: 0.19,
    clearcoat: 1,
    clearcoatRoughness: 0.11,
    ...extra,
  });
const turn = (profile, n = 64) =>
  new T.LatheGeometry(
    profile.map((p) => new T.Vector2(...p)),
    n,
  );
const ring = (r, t) => new T.TorusGeometry(r, t, 8, 64);
const oval = (x, y, z) => new T.SphereGeometry(1, 32, 16).scale(x, y, z);
const tube = (points, r, n = 16) =>
  new T.TubeGeometry(new T.CatmullRomCurve3(points), n, r, 6, false);
function bevel(w, h, d, r) {
  if (!r) return new T.BoxGeometry(w, h, d);
  const a = w / 2 - r,
    b = h / 2 - r;
  const s = new T.Shape();
  s.moveTo(-a, -b);
  s.lineTo(a, -b);
  s.lineTo(a, b);
  s.lineTo(-a, b);
  s.closePath();
  return new T.ExtrudeGeometry(s, {
    depth: d - 2 * r,
    bevelSize: r,
    bevelThickness: r,
    bevelSegments: 3,
  }).translate(0, 0, r - d / 2);
}
// Bake local transforms and batch by finish, keeping transparent shells separate by material.
function workshop() {
  const batches = new Map();
  function add(g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z);
    if (!batches.has(m)) batches.set(m, []);
    batches.get(m).push(g);
  }
  const box = (m, w, h, d, x, y, z, r = 0, angle = 0) =>
    add(bevel(w, h, d, r), m, x, y, z, 0, 0, angle);
  const disk = (m, r, h, x, y, z, front = false, n = 48) =>
    add(new T.CylinderGeometry(r, r, h, n), m, x, y, z, front ? pi / 2 : 0);
  function build(name, w, h) {
    const group = new T.Group();
    group.name = name;
    for (const [m, parts] of batches) {
      const g = new T.BufferGeometry(),
        indices = [];
      let start = 0;
      for (const p of parts) {
        const count = p.attributes.position.count;
        for (let i = 0; i < (p.index?.count ?? count); i++)
          indices.push(start + (p.index ? p.index.getX(i) : i));
        start += count;
      }
      g.setIndex(indices);
      for (const key of [
        "position",
        "normal",
        ...(m.map || m.bumpMap ? ["uv"] : []),
        ...(m.vertexColors ? ["color"] : []),
      ]) {
        const size = parts[0].attributes[key].itemSize,
          data = new Float32Array(start * size);
        let offset = 0;
        for (const p of parts) {
          const a = p.attributes[key].array;
          data.set(a, offset);
          offset += a.length;
        }
        g.setAttribute(key, new T.BufferAttribute(data, size));
      }
      const mesh = new T.Mesh(g, m);
      mesh.castShadow = !m.transparent;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    const bounds = new T.Box3().setFromObject(group),
      c = bounds.getCenter(new V()),
      s = bounds.getSize(new V());
    for (const mesh of group.children)
      mesh.geometry
        .translate(-c.x, -bounds.min.y, -c.z)
        .scale(w / s.x, h / s.y, w / s.x);
    return group;
  }
  return { add, box, disk, build };
}

// Small printed details are generated locally; construction also works without a DOM.
function print(draw, w = 512, h = 256, paper = false) {
  const canvas = globalThis.document?.createElement("canvas");
  if (!canvas) return finish(0xe9d7ae, 0.48, 0, { visible: paper });
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  draw(ctx);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return finish(0xffffff, 0.48, 0, { map, alphaTest: 0.35 });
}

export function cameraProp() {
  const { add, box, disk, build } = workshop();
  const silver = finish(0xd5d6d3, 0.28, 0.56),
    edge = finish(0xf0ece1, 0.2, 0.65),
    steel = finish(0x646970, 0.34, 0.48);
  const black = finish(0x16181d, 0.35, 0.23),
    rubber = finish(0x28292b, 0.61),
    ink = finish(0x060810),
    red = enamel(0xd7371c);
  const grain = new Uint8Array(128 * 128 * 4);
  let seed = 19;
  for (let i = 0; i < grain.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    grain[i] = grain[i + 1] = grain[i + 2] = seed % 256;
    grain[i + 3] = 255;
  }
  const bump = new T.DataTexture(grain, 128, 128);
  bump.wrapS = bump.wrapT = T.RepeatWrapping;
  bump.repeat.set(2, 2);
  bump.magFilter = T.LinearFilter;
  bump.needsUpdate = true;
  const leather = finish(0x202124, 0.57, 0, {
    bumpMap: bump,
    bumpScale: 0.0012,
  });
  box(black, 0.974, 0.46, 0.29, 0, 0.256, 0, 0.032);
  box(leather, 0.965, 0.35, 0.303, 0, 0.223, 0, 0.026);
  box(silver, 0.98, 0.047, 0.306, 0, 0.0235, 0, 0.013);
  box(steel, 0.975, 0.009, 0.304, 0, 0.049, 0);
  box(silver, 0.98, 0.105, 0.3, 0, 0.454, 0, 0.016);
  box(black, 0.97, 0.009, 0.301, 0, 0.402, 0);
  box(leather, 0.128, 0.338, 0.09, -0.395, 0.221, 0.151, 0.031);
  for (const side of [-1, 1]) {
    add(ring(0.03, 0.006), steel, side * 0.482, 0.365, 0.05, 0, side * 0.64);
    disk(steel, 0.014, 0.012, side * 0.458, 0.366, 0.155, true);
    disk(black, 0.009, 0.003, side * 0.428, 0.456, 0.151, true);
    box(edge, 0.012, 0.002, 0.002, side * 0.428, 0.456, 0.153, 0, 0.5);
  }
  const prism = new T.Shape();
  prism.moveTo(-0.19, 0.45);
  prism.lineTo(-0.17, 0.535);
  prism.lineTo(-0.095, 0.626);
  prism.lineTo(0.095, 0.626);
  prism.lineTo(0.17, 0.535);
  prism.lineTo(0.19, 0.45);
  prism.closePath();
  add(
    new T.ExtrudeGeometry(prism, {
      depth: 0.31,
      bevelSegments: 3,
      bevelSize: 0.008,
      bevelThickness: 0.008,
    }),
    silver,
    0,
    0,
    -0.134,
  );
  box(black, 0.16, 0.019, 0.138, 0, 0.641, -0.03, 0.004);
  for (const x of [-0.065, 0.065])
    box(edge, 0.026, 0.009, 0.138, x, 0.648, -0.03);
  box(rubber, 0.152, 0.089, 0.05, 0, 0.553, -0.152, 0.014);
  box(ink, 0.109, 0.057, 0.012, 0, 0.553, -0.18, 0.005);
  function badge(str, x, y, z, w, h) {
    add(
      new T.PlaneGeometry(w, h),
      print(
        (c) => {
          c.fillStyle = "#0c1015";
          c.font = "900 106px Arial";
          c.fillText(str, 256, 68, 500);
        },
        512,
        128,
      ),
      x,
      y,
      z,
    );
  }
  badge("KOVA", 0, 0.555, 0.185, 0.205, 0.069);
  badge("XR–7", 0.337, 0.456, 0.151, 0.118, 0.041);
  for (const [x, z, r] of [
    [0.356, 0, 0.078],
    [-0.251, -0.027, 0.064],
    [-0.401, 0.059, 0.039],
  ]) {
    disk(black, r, 0.018, x, 0.512, z);
    disk(silver, r, 0.036, x, 0.536, z);
    disk(black, r * 0.83, 0.006, x, 0.557, z);
    for (let i = 0; i < 36; i++)
      add(
        new T.BoxGeometry(0.004, 0.026, 0.005),
        steel,
        x + r * Math.sin((i * tau) / 36),
        0.535,
        z + r * Math.cos((i * tau) / 36),
        0,
        (i * tau) / 36,
      );
    disk(edge, r * 0.51, 0.008, x, 0.561, z);
  }
  box(silver, 0.108, 0.01, 0.027, 0.356, 0.57, 0, 0.004);
  box(black, 0.173, 0.015, 0.047, -0.324, 0.523, -0.066, 0.005, -0.18);
  disk(steel, 0.033, 0.025, 0.298, 0.313, 0.159, true);
  disk(black, 0.022, 0.015, 0.298, 0.313, 0.176, true);
  box(silver, 0.023, 0.114, 0.016, 0.318, 0.263, 0.184, 0.006, 0.39);
  disk(red, 0.014, 0.012, -0.276, 0.333, 0.165, true);
  const cy = 0.246;
  box(black, 0.407, 0.405, 0.066, 0, cy, 0.163, 0.028);
  for (const [m, r, z, d] of [
    [silver, 0.225, 0.199, 0.048],
    [steel, 0.214, 0.229, 0.022],
    [black, 0.202, 0.26, 0.067],
    [silver, 0.205, 0.297, 0.009],
    [black, 0.198, 0.378, 0.155],
    [rubber, 0.202, 0.381, 0.094],
    [steel, 0.201, 0.44, 0.008],
    [black, 0.197, 0.462, 0.038],
    [edge, 0.195, 0.483, 0.005],
    [ink, 0.19, 0.487, 0.006],
  ])
    disk(m, r, d, 0, cy, z, true, 80);
  for (let i = 0; i < 96; i++) {
    const a = (i * tau) / 96;
    box(
      black,
      0.007,
      0.009,
      0.091,
      0.202 * Math.sin(a),
      cy + 0.202 * Math.cos(a),
      0.38,
      0,
      -a,
    );
    if (i % 2 === 0)
      box(
        i === 0 ? red : edge,
        0.003,
        0.004,
        i % 8 ? 0.012 : 0.026,
        0.202 * Math.sin(a),
        cy + 0.202 * Math.cos(a),
        0.267,
        0,
        -a,
      );
  }
  for (const r of [0.183, 0.132, 0.124, 0.114, 0.097])
    add(ring(r, 0.003), r === 0.132 ? steel : black, 0, cy, 0.493);
  add(
    new T.PlaneGeometry(0.38, 0.38),
    print(
      (c) => {
        c.font = "bold 23px Arial";
        c.fillStyle = "#f8eacc";
        for (const [s, base] of [
          ["KOVANON   •   MC   50mm", 0],
          ["1 : 1.4     Ø 52     JAPAN", pi],
        ])
          [...s].forEach((ch, i) => {
            c.save();
            c.translate(256, 256);
            c.rotate(base + (i - (s.length - 1) / 2) * 0.099);
            c.fillText(ch, 0, -212);
            c.restore();
          });
      },
      512,
      512,
    ),
    0,
    cy,
    0.495,
  );
  add(
    oval(0.109, 0.109, 0.022),
    enamel(0x142e46, { emissive: 0x051322 }),
    0,
    cy,
    0.49,
  );
  const shine = finish(0x85d8d8, 0.12, 0.25, { emissive: 0x235768 });
  add(
    new T.TorusGeometry(0.077, 0.003, 6, 32, 1.36),
    shine,
    0,
    cy,
    0.506,
    0,
    0,
    1.65,
  );
  add(
    oval(0.017, 0.008, 0.002),
    finish(0xffedcd, 0.1, 0, { emissive: 0xb68958 }),
    -0.041,
    cy + 0.05,
    0.509,
    0,
    0,
    0.55,
  );
  add(oval(0.011, 0.006, 0.002), shine, 0.038, cy - 0.025, 0.511);
  return build("Kova XR-7", 1, 0.65);
}

export function perfume() {
  const { add, box, disk, build } = workshop();
  const brass = finish(0xe6ad55, 0.24, 0.58),
    gold = finish(0xffdc8f, 0.17, 0.51),
    bronze = finish(0x91532b, 0.32, 0.51);
  add(
    turn(
      [
        [0, 0],
        [0.49, 0],
        [0.522, 0.008],
        [0.544, 0.044],
        [0.544, 0.055],
        [0.53, 0.055],
        [0.51, 0.026],
        [0, 0.026],
      ],
      96,
    ).scale(1, 1, 0.52),
    brass,
  );
  for (const [r, y, t, m] of [
    [0.543, 0.055, 0.007, gold],
    [0.53, 0.025, 0.004, bronze],
    [0.493, 0.027, 0.003, gold],
  ])
    add(
      ring(r, t)
        .rotateX(pi / 2)
        .scale(1, 1, 0.52),
      m,
      0,
      y,
    );
  for (let i = 0; i < 108; i++)
    add(
      oval(0.006, 0.005, 0.005),
      gold,
      0.54 * Math.sin((tau * i) / 108),
      0.038,
      0.281 * Math.cos((tau * i) / 108),
    );
  const bottles = [
    [
      "ROSE",
      -0.315,
      0.034,
      0xb52146,
      0xff617a,
      0.138,
      0.302,
      0.175,
      [
        [0, 0],
        [0.104, 0],
        [0.127, 0.02],
        [0.138, 0.105],
        [0.135, 0.152],
        [0.112, 0.204],
        [0.061, 0.239],
        [0.042, 0.25],
        [0.042, 0.276],
        [0, 0.276],
      ],
      48,
    ],
    [
      "NUIT",
      0,
      -0.047,
      0x086b65,
      0x48f4c0,
      0.157,
      0.46,
      0.232,
      [
        [0, 0],
        [0.14, 0],
        [0.157, 0.022],
        [0.157, 0.366],
        [0.142, 0.395],
        [0.063, 0.416],
        [0.051, 0.434],
        [0, 0.434],
      ],
      8,
    ],
    [
      "IRIS",
      0.313,
      0.025,
      0x543298,
      0xb684ff,
      0.134,
      0.36,
      0.182,
      [
        [0, 0],
        [0.105, 0],
        [0.125, 0.023],
        [0.134, 0.062],
        [0.134, 0.21],
        [0.12, 0.248],
        [0.064, 0.29],
        [0.038, 0.319],
        [0.038, 0.334],
        [0, 0.334],
      ],
      16,
    ],
  ];
  bottles.forEach(([name, x, z, hue, light, r, top, y, profile, n], i) => {
    const shell = enamel(light, {
      transparent: true,
      opacity: 0.31,
      depthWrite: false,
      flatShading: i !== 0,
    });
    const liquid = enamel(hue, {
      emissive: hue,
      emissiveIntensity: 0.16,
      flatShading: i !== 0,
    });
    const body = turn(profile, n).rotateY(pi / n);
    add(body.clone().scale(0.924, 0.881, 0.924), liquid, x, 0.05, z);
    add(body, shell, x, 0.026, z);
    const glint = finish(light, 0.14, 0.15, {
      emissive: light,
      emissiveIntensity: 0.32,
    });
    for (const a of [-0.83, -0.69, 1.18]) {
      const pts = profile
        .slice(2, -2)
        .map(
          ([rad, H]) =>
            new V(x + rad * Math.sin(a), 0.026 + H, z + rad * Math.cos(a)),
        );
      add(tube(pts, a === -0.83 ? 0.0027 : 0.0012), glint);
    }
    disk(brass, 0.057, 0.059, x, top + 0.017, z);
    for (const dy of [-0.009, 0.004, 0.039])
      add(ring(0.058, 0.004), gold, x, top + dy, z, pi / 2);
    add(ring(i === 1 ? 0.14 : 0.113, 0.004), brass, x, 0.038, z, pi / 2);
    if (i === 0) {
      add(oval(0.078, 0.062, 0.078), enamel(0x371327), x, top + 0.099, z);
      add(ring(0.078, 0.004), gold, x, top + 0.099, z, pi / 2);
    } else if (i === 1) {
      disk(bronze, 0.074, 0.134, x, 0.575, z);
      for (let j = 0; j < 32; j++)
        disk(
          brass,
          0.006,
          0.121,
          x + 0.073 * Math.sin((tau * j) / 32),
          0.575,
          z + 0.073 * Math.cos((tau * j) / 32),
          false,
          8,
        );
      disk(gold, 0.079, 0.011, x, 0.6445, z);
      disk(gold, 0.079, 0.011, x, 0.511, z);
    } else {
      add(
        turn(
          [
            [0, 0],
            [0.044, 0],
            [0.088, 0.071],
            [0.062, 0.108],
            [0, 0.108],
          ],
          10,
        ),
        enamel(0xc7acdf, { flatShading: true }),
        x,
        top + 0.045,
        z,
      );
      disk(gold, 0.063, 0.006, x, top + 0.154, z);
    }
    const front = z + r * Math.cos(pi / n),
      w = i === 1 ? 0.117 : 0.126,
      h = i === 1 ? 0.145 : 0.094;
    box(gold, w + 0.008, h + 0.008, 0.012, x, y, front - 0.004, 0.003);
    add(
      new T.PlaneGeometry(w, h),
      print(
        (c) => {
          c.fillStyle = i === 1 ? "#10272a" : "#f6e6cb";
          c.fillRect(0, 0, 512, 512);
          c.strokeStyle = "#c59243";
          c.lineWidth = 6;
          c.strokeRect(16, 16, 480, 480);
          c.fillStyle = "#cc9852";
          c.font = "72px serif";
          c.fillText("✧", 256, 107);
          c.fillRect(175, 325, 162, 4);
          c.fillStyle = i === 1 ? "#ffe6a6" : "#412630";
          c.font = "104px Georgia,serif";
          c.fillText(name, 256, 239);
          c.font = "34px serif";
          c.fillText("E A U   D E   P A R F U M", 256, 396);
        },
        512,
        512,
        true,
      ),
      x,
      y,
      front + 0.003,
    );
  });
  return build("Parfumerie", 1.1, 0.65);
}

export function plant() {
  const { add, disk, build } = workshop();
  const glaze = enamel(0xe3cfaa, { roughness: 0.32, clearcoat: 0.48 }),
    rim = finish(0x9a6138, 0.38, 0.22),
    sage = enamel(0x48716a);
  add(
    turn([
      [0, 0],
      [0.246, 0],
      [0.253, 0.026],
      [0.267, 0.036],
      [0.31, 0.085],
      [0.348, 0.29],
      [0.351, 0.448],
      [0.335, 0.512],
      [0.336, 0.537],
      [0.32, 0.543],
      [0.307, 0.532],
      [0.309, 0.45],
      [0, 0.45],
    ]),
    glaze,
  );
  for (const [r, y, t, m] of [
    [0.252, 0.026, 0.006, rim],
    [0.337, 0.516, 0.009, sage],
    [0.335, 0.537, 0.006, rim],
    [0.351, 0.449, 0.006, sage],
    [0.352, 0.429, 0.003, rim],
  ])
    add(ring(r, t), m, 0, y, 0, pi / 2);
  for (let j = 0; j < 56; j++) {
    const a = (tau * j) / 56;
    add(
      tube(
        [
          [0.306, 0.083],
          [0.328, 0.19],
          [0.346, 0.292],
          [0.349, 0.405],
        ].map(([r, y]) => new V(r * Math.sin(a), y, r * Math.cos(a))),
        0.005,
        10,
      ),
      glaze,
    );
  }
  disk(finish(0x342018, 0.98), 0.314, 0.03, 0, 0.479, 0);
  const bark = finish(0x65402a, 0.92);
  for (let i = 0; i < 78; i++) {
    const r = 0.29 * Math.sqrt(i / 78);
    add(
      new T.DodecahedronGeometry(0.009 + 0.006 * Math.sin(i)),
      bark,
      r * Math.sin(i * 2.4),
      0.495,
      r * Math.cos(i * 2.4),
    );
  }
  const stem = finish(0x507132, 0.55),
    leaves = finish(0xffffff, 0.41, 0, {
      vertexColors: true,
      side: T.DoubleSide,
    });
  // Outward arching blades with folded spines, swept secondary veins and rippled edges.
  const up = new V(0, 1, 0);
  for (let i = 0; i < 29; i++) {
    const a = i * 2.4 + 0.34,
      k = i / 28,
      radial = new V(Math.sin(a), 0, Math.cos(a)),
      side = new V(Math.cos(a), 0, -Math.sin(a));
    const spread = 0.21 * (1 - k) + 0.09 + 0.044 * Math.sin(4 * i),
      rise = 0.77 + 0.72 * k + 0.086 * Math.sin(i * 3);
    const base = radial.clone().multiplyScalar(spread).setY(rise);
    add(
      tube(
        [
          radial
            .clone()
            .multiplyScalar(spread * 0.28)
            .setY(0.472),
          radial
            .clone()
            .multiplyScalar(spread * 0.51)
            .setY(0.47 + (rise - 0.47) * 0.62),
          base,
        ],
        0.009 + 0.004 * (1 - k),
      ),
      stem,
    );
    const length = 0.53 + 0.22 * k + 0.067 * Math.cos(i * 2),
      width = 0.123 + 0.064 * Math.sin(k * pi) + 0.024 * Math.sin(i * 8);
    const angle = -0.56 + 1.87 * k + 0.28 * Math.sin(i * 7),
      bend = 0.25 + 0.19 * (1 - k),
      twist = 0.48 * Math.sin(i * 5);
    const dark = new T.Color([0x104632, 0x185333, 0x205a35, 0x275a25][i % 4]),
      bright = new T.Color(i % 3 ? 0x75a33e : 0xa4be52);
    const pos = [],
      col = [],
      idx = [],
      rows = 36,
      cols = 16;
    for (let j = 0; j <= rows; j++) {
      const t = j / rows,
        arch = Math.sin(pi * t),
        slope = angle + bend * pi * Math.cos(pi * t);
      const center = base
        .clone()
        .addScaledVector(
          radial,
          length * (Math.cos(angle) * t - Math.sin(angle) * arch * bend),
        )
        .addScaledVector(
          up,
          length * (Math.sin(angle) * t + Math.cos(angle) * arch * bend),
        )
        .addScaledVector(side, 0.065 * t * t * Math.sin(i));
      const normal = up
        .clone()
        .multiplyScalar(Math.cos(slope))
        .addScaledVector(radial, -Math.sin(slope));
      for (let b = 0; b <= cols; b++) {
        const u = (2 * b) / cols - 1,
          v = Math.abs(u),
          vein = Math.pow(Math.max(0, Math.cos(15 * pi * (t - 0.14 * v))), 8);
        const w =
          width *
          (0.008 + Math.pow(arch, 0.72)) *
          (1.18 - 0.4 * t) *
          (1 + 0.037 * Math.sin(26 * t + i));
        const fold =
          0.32 * v -
          0.48 * v * v +
          twist * u * (2 * t - 0.55) +
          0.056 * Math.sin(t * 27 + u) * v +
          0.035 * vein;
        const p = center
          .clone()
          .addScaledVector(side, u * w)
          .addScaledVector(normal, w * fold);
        pos.push(p.x, p.y, p.z);
        const c = dark
          .clone()
          .lerp(
            bright,
            b === 8
              ? 0.77
              : 0.045 +
                  0.16 * k +
                  0.17 * vein +
                  0.13 * (1 - v) +
                  0.045 * Math.sin(i + u * 8 + t * 8),
          );
        c.multiplyScalar(0.65 + 0.35 * arch + 0.13 * t);
        col.push(c.r, c.g, c.b);
        if (j && b) {
          const n = j * (cols + 1) + b;
          idx.push(n - cols - 2, n - 1, n, n - cols - 2, n, n - cols - 1);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setIndex(idx);
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    add(g, leaves);
  }
  return build("Calathea", 1.6, 2.2);
}
