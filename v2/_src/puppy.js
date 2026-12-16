import * as T from "three";

export function puppy() {
  const root = new T.Group();
  const { sin, exp, abs } = Math,
    smooth = T.MathUtils.smoothstep;
  const clay = (color, roughness = 0.78) =>
    new T.MeshStandardMaterial({ color, roughness });
  const honey = clay(0xe88a40),
    cream = clay(0xffebcc),
    toast = clay(0xc86931);
  const ink = clay(0x321d24),
    glass = clay(0x23151b, 0.21),
    rose = clay(0xfa8186);
  const red = clay(0xdb2338),
    darkRed = clay(0xa9142e),
    piping = clay(0xffac75);
  const sparkle = new T.MeshBasicMaterial({ color: 0xfffcf4 });
  const painted = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.85,
  });
  const sphere = new T.SphereGeometry(1, 32, 20);
  function place(parent, obj, x = 0, y = 0, z = 0) {
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  function group(parent, ...xyz) {
    return place(parent, new T.Group(), ...xyz);
  }
  function oval(parent, mat, x, y, z, w, h, d, geo = sphere) {
    const m = place(parent, new T.Mesh(geo, mat), x, y, z);
    m.scale.set(w, h, d);
    m.castShadow = mat !== sparkle;
    return m;
  }
  function stroke(parent, mat, r, points, closed = false) {
    const path = new T.CatmullRomCurve3(
      points.map((p) => new T.Vector3(...p)),
      closed,
    );
    return oval(
      parent,
      mat,
      0,
      0,
      0,
      1,
      1,
      1,
      new T.TubeGeometry(path, points.length * 6, r, 12, closed),
    );
  }
  function sculpt(geo, fn) {
    const p = geo.attributes.position,
      colors = [],
      v = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      const c = fn(v.fromBufferAttribute(p, i), i);
      p.setXYZ(i, v.x, v.y, v.z);
      if (c) colors.push(c.r, c.g, c.b);
    }
    if (colors.length)
      geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }

  // A single continuous coat, with a pale scalloped urajiro mask and apricot blush.
  const head = group(root, 0, 0.855, 0.055);
  const blush = new T.Color(0xf88975),
    brow = new T.Color(0xffdcac);
  const bell = (a) => exp(-a * a);
  const skull = sculpt(new T.SphereGeometry(1, 160, 104), (v) => {
    const u = abs(v.x),
      y = v.y,
      front = smooth(v.z, 0, 0.48);
    v.x *= 1 - 0.125 * y;
    v.y *= 1.12 - 0.12 * y * y;
    const edge =
      -0.44 +
      front * (0.22 + 0.27 * bell(u / 0.24) + 0.16 * bell((u - 0.79) / 0.24));
    const c = toast.color.clone().lerp(honey.color, smooth(y, -0.7, 0.44));
    c.lerp(cream.color, 1 - smooth(y - edge, -0.025, 0.025));
    c.lerp(
      brow,
      front *
        (1 -
          smooth(
            Math.hypot(
              (u - 0.367) / 0.119,
              (y - 0.337 + 0.29 * (u - 0.367)) / 0.074,
            ),
            0.82,
            1.15,
          )),
    );
    return c.lerp(
      blush,
      0.83 * front * bell((u - 0.617) / 0.117) * bell((y + 0.188) / 0.083),
    );
  });
  oval(head, painted, 0, 0, 0, 0.4962, 0.35, 0.38, skull);
  const earShape = sculpt(new T.SphereGeometry(1, 48, 32), (v) => {
    v.x *= 0.88 - 0.53 * v.y;
    v.z *= 0.91 - 0.34 * v.y;
    v.y += 0.14 * (1 - v.y * v.y);
  });
  const inner = clay(0xf29878),
    eyes = [],
    ears = [];
  for (const s of [-1, 1]) {
    const ear = group(head, s * 0.295, 0.217, -0.038);
    ears.push(ear);
    ear.rotation.y = s * 0.2;
    oval(ear, honey, 0, 0.087, 0, 0.158, 0.193, 0.118, earShape);
    oval(ear, cream, 0, 0.105, 0.045, 0.116, 0.139, 0.082, earShape);
    oval(ear, inner, 0, 0.119, 0.067, 0.087, 0.107, 0.066, earShape);

    const socket = group(head, s * 0.191, 0.005, 0.349);
    socket.rotation.y = s * 0.31;
    const eye = group(socket);
    oval(eye, glass, 0, 0, 0, 0.065, 0.076, 0.039);
    oval(eye, clay(0x82432a, 0.38), 0, -0.027, 0.019, 0.049, 0.042, 0.017);
    oval(eye, glass, 0, 0.009, 0.019, 0.054, 0.057, 0.024);
    oval(eye, sparkle, -0.019, 0.031, 0.04, 0.015, 0.016, 0.007);
    oval(eye, sparkle, 0.022, -0.026, 0.037, 0.0068, 0.0068, 0.004);
    const lid = stroke(socket, ink, 0.008, [
      [-0.054, -0.008, 0.012],
      [0, 0.017, 0.024],
      [0.054, -0.008, 0.012],
    ]);
    eyes.push({ eye, lid });
  }
  oval(head, cream, 0, -0.104, 0.352, 0.187, 0.118, 0.103);
  const noseShape = sculpt(sphere.clone(), (v) => {
    v.x *= 1 + 0.32 * v.y;
  });
  oval(head, glass, 0, -0.064, 0.453, 0.059, 0.04, 0.035, noseShape);
  oval(head, clay(0xb3897b), -0.016, -0.048, 0.482, 0.014, 0.005, 0.003);
  stroke(head, ink, 0.005, [
    [0, -0.087, 0.46],
    [0, -0.126, 0.456],
  ]);
  const tongue = group(head, 0, -0.143, 0.453);
  oval(tongue, ink, 0, -0.009, 0, 0.044, 0.038, 0.01);
  oval(tongue, rose, 0, -0.031, 0.009, 0.033, 0.036, 0.012);
  for (const s of [-1, 1]) {
    stroke(head, ink, 0.006, [
      [0, -0.124, 0.455],
      [s * 0.039, -0.144, 0.448],
      [s * 0.075, -0.138, 0.443],
      [s * 0.094, -0.118, 0.441],
    ]);
  }

  const chest = group(root);
  oval(chest, honey, 0, 0.34, -0.052, 0.297, 0.34, 0.285);
  oval(chest, cream, 0, 0.289, 0.125, 0.205, 0.253, 0.133);
  for (const s of [-1, 1]) {
    oval(root, toast, s * 0.228, 0.16, -0.081, 0.15, 0.16, 0.199);
    oval(root, cream, s * 0.277, 0.066, 0.044, 0.112, 0.066, 0.135);
    oval(root, honey, s * 0.136, 0.253, 0.186, 0.092, 0.211, 0.098).rotation.x =
      -0.21;
    oval(root, cream, s * 0.136, 0.079, 0.256, 0.109, 0.079, 0.135);
    for (const k of [-1, 0, 1])
      oval(
        root,
        cream,
        s * 0.136 + k * 0.053,
        0.058,
        0.338 - 0.013 * abs(k),
        0.046,
        0.052,
        0.064,
      );
  }
  // Rolled kerchief with a side knot, two hanging ends and contrasting woven edge.
  const scarf = group(chest, 0, 0.491, 0.016);
  scarf.rotation.z = -0.065;
  oval(scarf, darkRed, 0, 0, 0, 0.337, 0.101, 0.322);
  oval(scarf, red, 0, 0.037, 0, 0.352, 0.09, 0.335);
  const hem = new T.TorusGeometry(0.308, 0.008, 10, 64);
  oval(scarf, piping, 0, -0.031, 0, 1.05, 1, 1, hem).rotation.x = Math.PI / 2;
  const knot = group(scarf, -0.203, -0.043, 0.271);
  for (const s of [-1, 1]) {
    const flap = group(knot);
    flap.rotation.z = s * 0.44 + 0.09;
    flap.rotation.x = -0.25;
    oval(flap, s < 0 ? darkRed : red, 0, -0.087, 0, 0.053, 0.124, 0.03);
    oval(flap, piping, 0, -0.158, 0, 0.045, 0.009, 0.027);
  }
  oval(knot, red, 0, 0, 0.029, 0.078, 0.067, 0.055);

  const tail = group(root, 0.112, 0.178, -0.208);
  const curl = new T.CatmullRomCurve3(
    [
      [0, 0, 0],
      [0.17, 0.022, -0.101],
      [0.295, 0.154, -0.122],
      [0.244, 0.306, -0.128],
      [0.116, 0.33, -0.142],
      [0.067, 0.227, -0.17],
      [0.149, 0.172, -0.197],
      [0.19, 0.218, -0.209],
    ].map((p) => new T.Vector3(...p)),
  );
  const plume = sculpt(new T.TubeGeometry(curl, 80, 1, 24), (v, i) => {
    const f = Math.floor(i / 25) / 80,
      axis = curl.getPointAt(f);
    const r =
      (0.065 + 0.027 * sin(f * Math.PI)) * Math.sqrt(1 - smooth(f, 0.85, 1));
    v.sub(axis).multiplyScalar(r).add(axis);
    return honey.color.clone().lerp(cream.color, smooth(f, 0.64, 0.72));
  });
  oval(tail, painted, 0, 0, 0, 1, 1, 1, plume);

  function update(t, x = 0, y = 0, pet = 99) {
    const joy = smooth(pet, 0, 0.14) * (1 - smooth(pet, 0.68, 1.52));
    const breath = sin(2.8 * t),
      bounce = joy * sin(13 * pet);
    chest.scale.y = 1 + 0.014 * breath;
    head.position.y = 0.855 + 0.006 * breath + 0.013 * bounce;
    head.rotation.set(
      -0.16 * y - 0.095 * joy,
      0.29 * x,
      0.026 * sin(1.67 * t) - 0.076 * x + 0.116 * joy,
      "YXZ",
    );
    tail.rotation.z = 0.106 * sin(4.8 * t) + 0.24 * joy * sin(17 * pet);
    tail.rotation.y = 0.105 * sin(3.7 * t) + 0.27 * bounce;
    knot.rotation.z = 0.04 * breath + 0.17 * bounce;
    const wink = Math.max(
      joy,
      bell((((t + 1.2) % 4.8) - 3.2) / 0.077),
      bell((((t + 0.4) % 7.3) - 3.9) / 0.073),
    );
    tongue.scale.y = 0.39 + 0.61 * joy + 0.045 * breath;
    for (let i = 0; i < 2; i++) {
      const s = i * 2 - 1,
        { eye, lid } = eyes[i];
      ears[i].rotation.z =
        -s *
        (0.18 +
          0.29 * joy +
          0.07 * bounce +
          0.13 * bell((((t + i * 2) % 5.6) - 1.1) / 0.105));
      eye.scale.y = 1 - 0.96 * wink;
      eye.position.set(0.011 * x, 0.012 * y, 0);
      eye.visible = wink < 0.81;
      lid.visible = !eye.visible;
    }
  }
  update(0);
  return { root, update };
}
