import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { puppy } from "./puppy.js";
import { plant, cameraProp, perfume } from "./props.js";
import { sea } from "./sea.js";
const $ = (s) => document.querySelector(s),
  canvas = $("canvas"),
  renderer = new T.WebGLRenderer({ canvas, antialias: true }),
  scene = new T.Scene(),
  cam = new T.PerspectiveCamera(43, 1, 0.1, 32),
  V = T.Vector3,
  pi = Math.PI;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const put = (parent, obj, x = 0, y = 0, z = 0) => {
    parent.add(obj);
    obj.position.set(x, y, z);
    return obj;
  },
  group = (...a) => put(a[0], new T.Group(), ...a.slice(1)),
  mat = (color, roughness = 0.55, metalness = 0) =>
    new T.MeshStandardMaterial({ color, roughness, metalness }),
  flat = (color) => new T.MeshBasicMaterial({ color }),
  mesh = (p, geo, m, x, y, z) => {
    let o = put(p, new T.Mesh(geo, m.isMaterial ? m : mat(m)), x, y, z);
    o.castShadow = o.receiveShadow = true;
    return o;
  },
  box = (p, m, w, h, d, x, y, z, r = 0) =>
    mesh(
      p,
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      m,
      x,
      y,
      z,
    ),
  disk = (p, m, r, h, x, y, z) =>
    mesh(p, new T.CylinderGeometry(r, r, h, 48), m, x, y, z),
  plane = (p, m, w, h, x, y, z) =>
    put(p, new T.Mesh(new T.PlaneGeometry(w, h), m), x, y, z);
function texture(w, h, draw) {
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"));
  let t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const decal = (p, map, w, h, x, y, z) =>
  plane(p, new T.MeshBasicMaterial({ map, transparent: true }), w, h, x, y, z);
const soft = texture(256, 256, (c) => {
  let g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "#fff");
  g.addColorStop(0.33, "#ffffff66");
  g.addColorStop(1, "#ffffff00");
  c.fillStyle = g;
  c.fillRect(0, 0, 256, 256);
});
function glow(p, x, y, z, w, color, opacity) {
  const s = put(
    p,
    new T.Sprite(
      new T.SpriteMaterial({
        map: soft,
        color,
        opacity,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
    x,
    y,
    z,
  );
  s.scale.setScalar(w);
  return s;
}
function shadow(x, z, w, d) {
  plane(
    scene,
    new T.MeshBasicMaterial({
      map: soft,
      color: 0x11060b,
      depthWrite: false,
      transparent: true,
      opacity: 0.95,
    }),
    w,
    d,
    x,
    0.005,
    z,
  ).rotation.x = -pi / 2;
}
const oak = mat(0x995039),
  grain = texture(1024, 512, (c) => {
    c.fillStyle = "#e9b57c";
    c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 6500; i++) {
      c.strokeStyle = `rgba(60,15,12,${Math.random() * 0.22})`;
      c.beginPath();
      let x = Math.random() * 1200 - 260,
        y = Math.random() * 512;
      c.moveTo(x, y);
      c.quadraticCurveTo(
        x + 120,
        y + Math.sin(y * 0.06) * 8,
        x + Math.random() * 550,
        y + 2,
      );
      c.stroke();
    }
  });
oak.map = grain;
oak.roughness = 0.42;
for (let i = 0; i < 6; i++)
  box(scene, oak, 13, 0.15, 0.696, 0, -0.078, -1.4 + i * 0.7, 0.012);
const trim = mat(0x532a20),
  brass = mat(0xe4a65b, 0.3, 0.58),
  ink = mat(0x201d25),
  ivory = mat(0xe6d3ae),
  slate = mat(0x485259),
  night = sea();
put(scene, night.root, 0, 2.3, -6);
box(scene, trim, 16, 0.28, 0.56, 0, 0.13, -1.6, 0.04);
box(scene, brass, 16, 0.018, 0.03, 0, 0.23, -1.31);
for (let x of [-4.5, -1.45, 3.52, 6.6]) {
  box(scene, trim, 0.16, 8, 0.25, x, 3, -1.81, 0.024);
  box(scene, brass, 0.018, 8, 0.02, x + 0.055, 3, -1.67);
}
const puppyModel = puppy(),
  dog = put(scene, puppyModel.root, 1.61, 0.012, 0.36);
dog.rotation.y = -0.28;
dog.scale.setScalar(1.13);
shadow(1.6, 0.38, 1.95, 1.42);
const lens = put(scene, cameraProp(), 2.53, 0.012, 1.05);
lens.rotation.y = -0.42;
shadow(2.53, 1.03, 2, 0.94);
const scents = put(scene, perfume(), -2.9, 0.01, 0.8);
scents.rotation.y = 0.31;
shadow(-2.9, 0.8, 2, 0.95);
const leaves = put(scene, plant(), -3.59, 0, -0.85);
leaves.scale.setScalar(1.25);
shadow(-3.59, -0.85, 2, 1.4);
const lamp = group(scene, -2.16, 0, -0.4);
shadow(-2.16, -0.4, 1.2, 1);
disk(lamp, ink, 0.39, 0.08, 0, 0.05, 0);
disk(lamp, brass, 0.34, 0.045, 0, 0.11, 0);
disk(lamp, brass, 0.044, 1.56, 0, 0.88, 0);
disk(lamp, trim, 0.079, 0.23, 0, 0.25, 0);
const shade = mesh(
  lamp,
  new T.SphereGeometry(0.63, 64, 30, 0, pi * 2, 0, 1.53),
  mat(0xe54e10),
  0,
  1.56,
  0,
);
shade.material.emissive.set(0xff5207);
shade.material.emissiveIntensity = 0.9;
disk(lamp, brass, 0.635, 0.038, 0, 1.58, 0);
disk(lamp, flat(0xffefac), 0.624, 0.036, 0, 1.55, 0);
disk(lamp, brass, 0.064, 0.08, 0, 2.2, 0);
const bulb = glow(lamp, 0, 1.49, 0.38, 2.9, 0xff7e14, 0.43),
  light = put(scene, new T.PointLight(0xffad56, 7, 7), -2.09, 1.34, 0.08);
light.castShadow = true;
light.shadow.mapSize.set(512, 512);
light.shadow.normalBias = 0.018;
light.shadow.camera.near = 0.09;
light.shadow.autoUpdate = false;
light.shadow.needsUpdate = true;
scene.add(new T.HemisphereLight(0xbcdbff, 0xe49370, 0.78));
put(scene, new T.DirectionalLight(0x65baff, 2.25), 3, 4, -3);
put(scene, new T.PointLight(0x63fff6, 2.2, 3), -0.21, 1, 1.15);
put(scene, new T.PointLight(0xffbf85, 3, 5), 2.2, 2.4, 2.25);
const monitor = group(scene, -0.2, 0, -0.32);
monitor.rotation.x = -0.045;
shadow(-0.2, -0.24, 3.6, 2.3);
box(monitor, slate, 2.28, 0.36, 1.27, 0, 0.21, 0, 0.06);
box(monitor, ink, 2.2, 0.075, 1.21, 0, 0.44, 0, 0.03);
box(monitor, ivory, 2.17, 1.64, 1.19, 0, 1.29, 0, 0.112);
box(monitor, slate, 1.99, 1.36, 0.19, 0, 1.34, 0.548, 0.09);
box(monitor, ink, 1.91, 1.29, 0.16, 0, 1.34, 0.585, 0.075);
for (let i = 0; i < 21; i++)
  box(monitor, ink, 0.021, 0.156, 0.018, -0.98 + i * 0.032, 0.22, 0.638);
for (let i = 0; i < 3; i++)
  box(
    monitor,
    [ivory, ivory, 0xf3531e][i],
    0.14,
    0.13,
    0.052,
    0.49 + 0.18 * i,
    0.2,
    0.65,
    0.017,
  );
box(monitor, ink, 0.58, 0.035, 0.014, 0.024, 0.25, 0.644);
box(monitor, flat(0xbaff7a), 0.057, 0.025, 0.018, 0.034, 0.18, 0.645);
glow(monitor, 0.034, 0.18, 0.68, 0.19, 0x84ff25, 0.5);
const screen = texture(960, 640, (c) => {
  let g = c.createRadialGradient(480, 390, 10, 480, 310, 580);
  g.addColorStop(0, "#076278");
  g.addColorStop(1, "#021429");
  c.fillStyle = g;
  c.fillRect(0, 0, 960, 640);
  c.textAlign = "center";
  c.fillStyle = "#87ffed";
  c.font = "32px monospace";
  c.fillText("✳  3D / 4D VISION  ✳", 480, 113);
  c.shadowColor = "#27e4ff";
  c.shadowBlur = 19;
  c.fillStyle = "#e6fff1";
  c.font = "bold 116px Georgia";
  c.fillText("Gyeongsu Cho", 480, 292, 890);
  c.font = "italic 54px Georgia";
  c.fillText("Human & Animal Motion", 480, 392);
  c.font = "bold 32px monospace";
  c.fillStyle = "#ffde94";
  c.fillText("[  VIEW RESEARCH  ]", 480, 537);
  c.fillStyle = "#011e3040";
  for (let i = 0; i < 640; i += 5) c.fillRect(0, i, 960, 2);
});
const crt = decal(monitor, screen, 1.795, 1.17, 0, 1.34, 0.668);
glow(monitor, 0, 1.35, 0.77, 3.6, 0x10d9ef, 0.13);
const keys = group(scene, -0.21, 0.025, 1.12);
keys.rotation.x = 0.09;
box(keys, ivory, 2.07, 0.117, 0.69, 0, 0.053, 0, 0.043);
shadow(-0.21, 1.15, 3.1, 1.15);
let keyGeom = new RoundedBoxGeometry(0.111, 0.07, 0.106, 1, 0.014),
  caps = new T.InstancedMesh(keyGeom, ivory, 60);
keys.add(caps);
let n = 0;
for (let j = 0; j < 4; j++)
  for (let i = 0; i < 15; i++) {
    if (j === 3 && i > 3 && i < 11) continue;
    caps.setMatrixAt(
      n,
      new T.Matrix4().makeTranslation(
        (i - 7) * 0.129,
        0.142,
        (j - 1.5) * 0.141,
      ),
    );
    caps.setColorAt(
      n++,
      new T.Color(
        i === 0 && j === 0 ? 0xff4a13 : i % 14 === 0 ? 0x7e8e93 : 0xffffff,
      ),
    );
  }
caps.count = n;
box(keys, ivory, 0.88, 0.075, 0.108, 0, 0.142, 0.21, 0.014);
const mug = group(scene, -1.66, 0, 1.07);
shadow(-1.66, 1.07, 1.1, 0.82);
disk(mug, ivory, 0.235, 0.46, 0, 0.24, 0);
disk(mug, 0x321b13, 0.213, 0.012, 0, 0.471, 0);
mesh(mug, new T.TorusGeometry(0.14, 0.039, 12, 36), ivory, -0.233, 0.24, 0);
disk(mug, 0x307d74, 0.237, 0.095, 0, 0.19, 0);
const books = group(scene, 2.92, 0, -0.58);
books.rotation.y = -0.21;
for (let i = 0; i < 4; i++) {
  let b = group(books, 0, 0.09 + i * 0.186, 0);
  b.rotation.y = Math.sin(i * 7) * 0.15;
  box(
    b,
    [0x893728, 0x23414c, 0x958134, 0x73362b][i],
    1.23,
    0.18,
    0.92,
    0,
    0,
    0,
    0.02,
  );
  box(b, ivory, 1.2, 0.129, 0.92, 0.015, 0, 0.014);
}
const right = put(scene, plant(), 3.78, 0, -0.44);
right.rotation.y = 2.5;
const stars = new T.BufferGeometry(),
  pos = [];
for (let i = 0; i < 120; i++)
  pos.push(Math.random() * 9 - 4.5, Math.random() * 4, Math.random() * 3 - 1);
stars.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
const dust = put(
  scene,
  new T.Points(
    stars,
    new T.PointsMaterial({
      color: 0xffd594,
      map: soft,
      size: 0.034,
      opacity: 0.56,
      transparent: true,
      depthWrite: false,
    }),
  ),
);
const ray = new T.Raycaster(),
  mouse = new T.Vector2(),
  tip = $("#tip"),
  marks = $("#marks"),
  book = $("dialog");
let pet = -99,
  t = 0,
  pan = 0,
  drag,
  lit = true,
  mapped = false,
  small = false,
  zoom = false;
let targets;
const study = [
  [monitor, "Research", "work"],
  [dog, "Pet the puppy", "pet"],
  [lamp, "Switch lamp", "lamp"],
  [scents, "Digital scent", "scent"],
  [lens, "About Bob", "about"],
  [mug, "Coffee chat", "coffee"],
  [keys, "Zoom", "zoom"],
  [books, "Bob Wiki", "wiki"],
  [night.root, "Step onto terrace", "sky"],
];
import { deck } from "./deck.js";
import { roof } from "./roof.js";
import { lab } from "./lab.js";
const pins = [
  [-0.22, 1.25, 0.35],
  [1.58, 1, 0.45],
  [-2.17, 1.7, -0.5],
  [-2.88, 0.34, 0.84],
  [2.53, 0.37, 1.12],
  [-1.69, 0.38, 1.06],
  [0, 0.07, 1.21],
  [2.91, 0.66, -0.48],
  [3.3, 3.7, -6],
];
import { enrich } from "./study.js";
const updateDesk = enrich({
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
});
const rooms = [
    {
      scene,
      update: updateDesk,
      targets: study.map((a, i) => [...a, pins[i]]),
    },
  ],
  names = ["study", "terrace", "lab", "observatory"],
  buttons = [...document.querySelectorAll("#lift button")];
let room, index;
window.question = (title, body) => {
  const el = $("article");
  el.innerHTML =
    '<small>OBSERVATORY / OPEN QUESTIONS</small><h1 id="title"></h1><p></p><a href="../open-questions/">All questions ↗</a>';
  el.querySelector("h1").textContent = title;
  el.querySelector("p").textContent = body;
  book.showModal();
  book.scrollTop = 0;
};
function visit(i) {
  if (index === i) return;
  stopClip();
  pan = 0;
  zoom = false;
  drag = null;
  tip.textContent = "";
  if (mapped) $("#map").click();
  if (!rooms[i]) {
    const scene = new T.Scene();
    const build = [null, deck, lab, roof][i];
    rooms[i] = {
      scene,
      ...build({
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
        night,
      }),
    };
  }
  room = rooms[i];
  targets = room.targets;
  if (i !== 2) put(room.scene, night.root, 0, i === 3 ? 0 : 2.3, -6);
  if (index !== undefined && !reduce) {
    cam.position.set(
      i === 1 ? -1 : 0,
      2.55 + (i === 2 ? 1 : i === 3 ? -1 : 0),
      7.3,
    );
    canvas.animate([{ opacity: 0.12 }, { opacity: 1 }], { duration: 540 });
  }
  index = i;
  buttons.forEach((b, j) => b.setAttribute("aria-current", i === j));
  marks.replaceChildren();
  for (const [obj, label, id, p] of targets) {
    obj.traverse((o) => (o.userData.hit = { label, id }));
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => act(id, { point: new V(...p) });
    marks.append(b);
  }
  marks.hidden = true;
  $("#hint").textContent = [
    "Click objects · Drag to look around",
    "Touch the pool · Toggle the lanterns",
    "Select the dog to change scan mode",
    "Choose a star to open a question",
  ][i];
}
buttons.forEach((b, i) => (b.onclick = () => (location.hash = names[i])));
function route() {
  visit(Math.max(0, names.indexOf(location.hash.slice(1))));
}
window.addEventListener("hashchange", route);
function act(id, hit) {
  if (typeof id === "function") return id(hit);
  if (id === "sky") {
    location.hash = "terrace";
    return;
  }
  if (id === "stop") stopClip();
  else if (id === "pet") {
    pet = t;
    scanUntil = t + 2.3;
  } else if (id === "lamp") {
    lit = !lit;
    light.intensity = lit ? 7 : 0;
    bulb.visible = lit;
    shade.material.emissiveIntensity = lit ? 0.9 : 0;
  } else if (id === "zoom") zoom = !zoom;
  else if (id === "wiki") location.href = "../bob-wiki/";
  else if (id !== "water") window.show(id);
}
function pick(e) {
  mouse.set(
    (e.clientX / innerWidth) * 2 - 1,
    1 - (e.clientY / innerHeight) * 2,
  );
  ray.setFromCamera(mouse, cam);
  let r = ray.intersectObjects(targets.map((a) => a[0]))[0];
  if (!r) return;
  if (clip) return { id: "stop", label: "Return to desk" };
  if (r.object === night.root && r.uv.y < 0.54) {
    night.splash(r.uv.x, r.uv.y);
    return { label: "Ripple", id: "water" };
  }
  return { ...r.object.userData.hit, r };
}
canvas.onpointerdown = (e) => {
  drag = { x: e.clientX, p: pan };
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointercancel = () => (drag = null);
canvas.onpointermove = (e) => {
  if (drag && !clip) {
    pan = T.MathUtils.clamp(drag.p + (drag.x - e.clientX) * 0.009, -2.45, 2.45);
    return;
  }
  const hit = pick(e);
  canvas.style.cursor = hit ? "pointer" : "auto";
  tip.textContent = hit?.label || "";
  tip.style.left = T.MathUtils.clamp(e.clientX, 88, innerWidth - 88) + "px";
  tip.style.top = Math.max(28, e.clientY - 37) + "px";
};
canvas.onpointerleave = () => (tip.textContent = "");
canvas.onpointerup = (e) => {
  if (drag && Math.abs(e.clientX - drag.x) < 10) {
    const hit = pick(e);
    if (hit) act(hit.id, hit.r);
  }
  drag = null;
  tip.textContent = "";
};
$("#map").onclick = () => {
  mapped = !mapped;
  marks.hidden = !mapped;
  $("#map").textContent = mapped ? "× Hide labels" : "⊹ Explore";
};
function resize() {
  cam.aspect = innerWidth / innerHeight;
  small = cam.aspect < 1.23;
  pan = 0;
  renderer.setPixelRatio(
    Math.min(
      devicePixelRatio,
      1.65,
      Math.sqrt(2850000 / (innerWidth * innerHeight)),
    ),
  );
  renderer.setSize(innerWidth, innerHeight);
  $("#hint").textContent = small
    ? "Swipe to look around · Tap to explore"
    : "Click objects to explore";
}
resize();
window.addEventListener("resize", resize);
let last = -100,
  reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const v = new V();
function frame(now) {
  requestAnimationFrame(frame);
  if ((book.open && index !== 3) || now - last < (reduce ? 90 : 26)) return;
  last = now;
  t = now / 1000;
  let k = reduce ? 0 : 1,
    dx = mouse.x * k,
    dy = mouse.y * k;
  if (clip)
    cam.position.lerp(
      v.set(-0.2, 1.53, small ? 5.85 : 3.23),
      reduce ? 1 : 0.14,
    );
  else
    cam.position.lerp(
      v.set(pan + 0.32 * dx, 2.55 + 0.135 * dy, zoom ? 4.5 : 6.2),
      reduce ? 1 : 0.105,
    );
  cam.lookAt(pan - 0.08 - 0.042 * dx, 1.22 - 0.038 * dy, 0);
  cam.fov = small
    ? Math.max(46, (2 * Math.atan(0.219 / cam.aspect) * 180) / pi)
    : 43;
  if (clip) cam.lookAt(-0.2, 1.34, 0);
  if (index === 3)
    night.root.scale.setScalar(
      Math.max(1.12, 0.62 + 1.6 * Math.tan((cam.fov * pi) / 360)),
    );
  else night.root.scale.setScalar(1);
  cam.updateProjectionMatrix();
  scan();
  puppyModel.update(t * k, dx, dy, t - pet);
  night.update(t * k);
  dust.position.y = 0.13 * Math.sin(t * 0.4) * k;
  room.update?.(t * k, dx, dy);
  renderer.render(room.scene, cam);
  if (mapped)
    targets.forEach(([o], i) => {
      const [x, y, z] = targets[i][3];
      v.set(x, y, z).project(cam);
      const b = marks.children[i];
      b.style.left = (v.x + 1) * 50 + "%";
      b.style.top = (1 - v.y) * 50 + "%";
      b.style.display = Math.abs(v.x) > 0.88 ? "none" : "";
    });
}
let clip,
  scanUntil = -1;
const original = new Map(),
  grid = new T.MeshBasicMaterial({
    color: 0x60f5fa,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
dog.traverse((o) => {
  if (o.isMesh) original.set(o, o.material);
});
function scan() {
  if (scanUntil < 0) return;
  const phase = scanUntil - t;
  for (const [o, m] of original) {
    o.material =
      phase > 0 &&
      o.getWorldPosition(v).y < Math.min(phase * 2, (2.3 - phase) * 2)
        ? grid
        : m;
  }
  if (phase < 0) scanUntil = -1;
}
function stopClip() {
  if (!clip) return;
  clip.pause();
  clip.remove();
  crt.material.map.dispose();
  crt.material.map = screen;
  crt.scale.y = 1;
  clip = null;
  $("#stop").hidden = true;
}
$("#stop").onclick = stopClip;
document.addEventListener("click", (e) => {
  if (e.target.id !== "playCRT") return;
  if (index !== 0) {
    location.hash = "study";
    visit(0);
  }
  stopClip();
  clip = $("video");
  clip.controls = false;
  clip.hidden = true;
  document.body.appendChild(clip);
  book.close();
  clip.play().catch(() => stopClip());
  const tx = new T.VideoTexture(clip);
  tx.colorSpace = T.SRGBColorSpace;
  crt.material.map = tx;
  if (clip.videoWidth)
    crt.scale.y = Math.min(1, (1.53 * clip.videoHeight) / clip.videoWidth);
  $("#stop").hidden = false;
  if (mapped) $("#map").click();
});
window.addEventListener("keydown", (e) => {
  if (e.repeat || book.open) return;
  if (names[Number(e.key) - 1]) location.hash = names[Number(e.key) - 1];
  if (e.key === "Escape") {
    stopClip();
    zoom = false;
  } else if (e.key === "ArrowLeft" || e.key === "ArrowRight")
    pan = T.MathUtils.clamp(
      pan + (e.key === "ArrowLeft" ? -0.75 : 0.75),
      -2.45,
      2.45,
    );
  else if (e.key === "m") act("pet");
  else if (e.key === "z") act("zoom");
});
cam.position.set(0, 2.55, 6.2);
route();
frame(0);
$("#loading").remove();
