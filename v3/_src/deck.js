// Moon path: the open edge and the pearl highlights lead back to the offshore moon.
export function deck({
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
  glow,
  oak,
  brass,
  ink,
  ivory,
  plant,
}) {
  const root = group(scene),
    targets = [],
    lamps = [];
  const pi = Math.PI;
  put(root, new T.HemisphereLight(0xa6caff, 0x855663, 1.16));
  const moon = put(root, new T.DirectionalLight(0xb1dcff, 1.65), 3.3, 5, -5.9);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  Object.assign(moon.shadow.camera, {
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
    near: 0.1,
    far: 20,
  });
  moon.shadow.camera.updateProjectionMatrix();
  moon.shadow.normalBias = 0.012;
  put(root, new T.PointLight(0x48e9ff, 5, 5), 0, 0.32, -0.25);

  // Honed shell limestone and a crossed linen weave, both with relief.
  let seed = 27;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function finish(color, cloth = false) {
    const m = mat(color, cloth ? 0.94 : 0.49);
    m.map = texture(512, 512, (c) => {
      c.fillStyle = "#f9f6f1";
      c.fillRect(0, 0, 512, 512);
      if (cloth) {
        for (let i = 0; i < 512; i += 4) {
          c.fillStyle = `rgba(68,44,34,${0.08 + rand() * 0.16})`;
          c.fillRect(i, 0, 1, 512);
          c.fillRect(0, i, 512, 1);
        }
      } else {
        for (let i = 0; i < 1800; i++) {
          const x = rand() * 560 - 60,
            y = rand() * 512;
          c.fillStyle = `rgba(101,69,39,${rand() * 0.12})`;
          c.beginPath();
          c.ellipse(
            x,
            y,
            1 + rand() * 52,
            rand() * 3,
            -0.09 + 0.07 * Math.sin(y * 0.04),
            0,
            2 * pi,
          );
          c.fill();
        }
      }
      c.fillStyle = "#57433424";
      for (let i = 0; i < 22000; i++)
        c.fillRect(rand() * 512, rand() * 512, rand() * 3, rand() * 2);
    });
    m.bumpMap = m.map;
    m.bumpScale = cloth ? 0.004 : 0.009;
    return m;
  }
  const stone = finish(0xe2cbb1),
    linen = finish(0xffe9cd, true),
    seaSilk = linen.clone();
  seaSilk.color.setHex(0x32818a);
  const walnut = oak.clone();
  walnut.color.setHex(0x945939);
  const strip = flat(0xffbc69);
  box(root, ink, 15, 0.32, 4, 0, -0.18, 3);
  for (let i = 0; i < 10; i++)
    box(root, oak, 15, 0.095, 0.39, 0, -0.05, 1.2 + i * 0.4, 0.009);
  for (let i = -3; i <= 3; i++)
    box(root, stone, 0.995, 0.14, 0.46, i, -0.057, 0.87, 0.012);
  box(root, brass, 7, 0.012, 0.023, 0, 0.002, 1.13);
  for (const s of [-1, 1]) {
    box(root, ink, 4, 0.32, 6.9, s * 5.5, -0.18, -2.45);
    for (let i = 0; i < 6; i++) {
      const z = 0.425 - i * 1.15;
      box(root, stone, 0.4, 0.14, 1.145, s * 3.3, -0.057, z, 0.012);
      box(root, stone, 3.99, 0.14, 1.145, s * 5.5, -0.073, z, 0.012);
    }
    box(root, strip, 0.022, 0.016, 6.9, s * 3.54, 0.002, -2.45);
    // Open cabana wings with recessed amber lighting.
    box(root, stone, 2.9, 0.24, 7.7, s * 5.48, 3.65, -2.03, 0.035);
    box(root, walnut, 0.18, 0.23, 7.7, s * 4.09, 3.49, -2.03, 0.016);
    box(root, strip, 0.035, 0.022, 7.65, s * 4.12, 3.37, -2.03);
    for (const z of [-5.55, -1.2, 1.52]) {
      box(root, walnut, 0.2, 3.5, 0.22, s * 4.32, 1.74, z, 0.014);
      box(root, brass, 0.215, 0.19, 0.235, s * 4.32, 0.1, z);
    }
    for (let i = 0; i < 14; i++)
      box(root, oak, 0.11, 3.55, 0.074, s * 5.42, 1.76, -5.78 + i * 0.16);
  }

  const drops = Array.from({ length: 5 }, () => new T.Vector3(0, 0, -100));
  const uniforms = {
    clock: { value: 0 },
    drops: { value: drops },
    fire: { value: new T.Vector2(1, 1) },
  };
  const surface = new T.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec3 world;
      void main(){world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
    fragmentShader: `varying vec3 world;
      uniform float clock;
      uniform vec3 drops[5];
      uniform vec2 fire;
      float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){
        float t=clock; vec2 p=world.xz;
        vec2 q=p*vec2(2.3,5.8);
        float swell=noise(q*.55+t*vec2(.21,-.34));
        vec2 slope=vec2(noise(q+swell*2.+t*.48),noise(q*1.45-swell*2.-t*.55))-.5;
        slope+=.42*(vec2(noise(q*3.9+t),noise(q*4.3-t))-.5);
        float crest=0.;
        for(int i=0;i<5;i++){
          float age=t-drops[i].z;
          if(age>=0. && age<4.){
            vec2 d=p-drops[i].xy; float r=length(d), f=r-1.48*age;
            float wave=exp(-7.*f*f-age*.87)*sin(29.*f);
            slope+=d/(r+.03)*wave*1.65; crest+=wave*wave;
          }
        }
        vec3 eye=normalize(cameraPosition-world);
        vec3 n=normalize(vec3(.14*slope.x,1.,.22*slope.y));
        vec3 ray=reflect(-eye,n);
        float fres=pow(1.-clamp(dot(n,eye),0.,1.),3.);
        // Trace light through the air/water boundary to the tiled basin.
        vec3 bent=refract(-eye,n,.751);
        vec2 floorUV=p+bent.xz*(.82/max(.35,-bent.y));
        vec2 footprint=fwidth(floorUV*6.);
        vec2 grid=abs(fract(floorUV*6.)-.5);
        vec2 seam=1.-smoothstep(vec2(.012),.036+.5*footprint,.5-grid);
        seam*=.05/(.05+footprint);
        float grout=max(seam.x,seam.y);
        vec2 cell=floorUV*3.6;
        for(int j=0;j<3;j++) cell+=.63*sin(cell.yx*1.43+float(j)*2.+t*.43);
        float lace=pow(max(0.,1.-abs(sin(cell.x)+sin(cell.y))*.65),8.);
        float edge=min(3.1-abs(p.x),.64-p.y);
        vec3 water=mix(vec3(.003,.038,.088),vec3(.008,.29,.32),.29+.38*swell+.33*exp(-edge));
        float glaze=hash(floor(floorUV*6.))-.5;
        water*=1.-.36*grout+.12*glaze/(1.+length(footprint));
        // Recessed underwater lamps throw widening fans across the floor.
        vec2 lamp=vec2(3.1-abs(floorUV.x),abs(floorUV.y+2.65)-1.76);
        float fan=exp(-1.55*abs(lamp.x)-pow(abs(lamp.y)/(.19+.55*abs(lamp.x)),2.));
        water+=vec3(.08,.52,.61)*fan*(.61+lace);
        water+=vec3(.04,.25,.21)*(lace*.58+exp(-edge*4.)+crest);
        vec3 sky=mix(vec3(.31,.29,.45),vec3(.014,.046,.13),smoothstep(.0,.54,ray.y));
        vec3 col=mix(water,sky,.14+.8*fres);
        float moon=abs(ray.x-.26);
        col+=vec3(.78,.9,1.)*(.23*exp(-moon*10.)+1.6*exp(-moon*85.))*smoothstep(.04,.31, .53-ray.y);
        float streak=abs(abs(p.x+.49*slope.x)-(3.31-.28*(p.y+4.9)));
        col+=vec3(1.,.41,.09)*exp(-streak*9.)*smoothstep(-5.2,-4.4,p.y)*(p.x<0.?fire.x:fire.y)*(.5+slope.y);
        col+=vec3(.21,.58,.62)*exp(-max(0.,p.y+5.9)*26.);
        col+=vec3(.18,.42,.43)*exp(-abs(edge-.014-.009*slope.x)*96.)*(.65+.34*swell);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const pool = plane(root, surface, 6.2, 6.54, 0, -0.024, -2.63);
  pool.rotation.x = -pi / 2;
  let next = 0;
  targets.push([
    pool,
    "Make ripples",
    (hit) => {
      const p = hit.point;
      drops[next].set(p.x, p.z, uniforms.clock.value);
      next = (next + 1) % drops.length;
    },
    [0, 0, -1.35],
  ]);

  function lantern(x, y, z, size, power, index) {
    const g = group(root, x, y, z);
    g.scale.setScalar(size);
    const flame = flat(0xffdf93);
    disk(g, ink, 0.175, 0.055, 0, 0.028, 0);
    disk(g, brass, 0.178, 0.018, 0, 0.064, 0);
    disk(g, flame, 0.113, 0.38, 0, 0.265, 0);
    for (let i = 0; i < 8; i++)
      disk(
        g,
        brass,
        0.008,
        0.42,
        0.15 * Math.sin((i * pi) / 4),
        0.27,
        0.15 * Math.cos((i * pi) / 4),
      );
    disk(g, brass, 0.176, 0.032, 0, 0.476, 0);
    disk(g, ink, 0.13, 0.035, 0, 0.506, 0);
    mesh(g, new T.TorusGeometry(0.068, 0.009, 6, 24), brass, 0, 0.585, 0);
    const halo = glow(g, 0, 0.28, 0, 1.85, 0xff9c36, 0.58);
    halo.raycast = () => {};
    const light = put(g, new T.PointLight(0xff9a42, power, 3.6), 0, 0.4, 0);
    let on = true;
    lamps.push((t) => {
      const f = on
        ? 0.96 + 0.035 * Math.sin(3 * t + x) + 0.02 * Math.sin(8 * t + z)
        : 0;
      light.intensity = power * f;
      halo.material.opacity = 0.61 * f;
      if (index != null) uniforms.fire.value.setComponent(index, f);
    });
    targets.push([
      g,
      "Toggle lantern",
      () => {
        on = !on;
        flame.color.setHex(on ? 0xffdf93 : 0x674735);
      },
      [x, y + 0.39 * size, z],
    ]);
  }

  const foliage = plant();
  function planter(x, z, h, angle) {
    const pot = put(root, foliage.clone(), x, 0.005, z);
    pot.scale.setScalar(h);
    pot.rotation.y = angle;
  }
  for (const s of [-1, 1]) {
    planter(s * 4.27, -4.72, s < 0 ? 1.66 : 1.34, s * 0.63);
    planter(s * 4.91, -3.85, 0.87, s * 2);
    lantern(s * 3.33, 0.016, -4.9, 1.05, 3.7, s < 0 ? 0 : 1);
    // Floating hardwood daybeds, linen bolsters and contrasting welt.
    const bed = group(root, s * 3.05, 0, 1.87);
    bed.rotation.y = s * 0.17;
    box(bed, ink, 1.91, 0.19, 0.75, 0, 0.105, 0, 0.035);
    box(bed, strip, 1.94, 0.018, 0.78, 0, 0.192, 0);
    box(bed, walnut, 2.19, 0.115, 0.96, 0, 0.25, 0, 0.035);
    box(bed, linen, 2.12, 0.205, 0.91, 0, 0.404, 0, 0.087);
    box(bed, walnut, 0.105, 0.61, 0.9, s * 1.04, 0.56, 0, 0.035).rotation.z =
      -s * 0.18;
    box(bed, linen, 0.27, 0.61, 0.88, s * 0.86, 0.7, 0, 0.12).rotation.z =
      -s * 0.24;
    const pillow = box(
      bed,
      seaSilk,
      0.26,
      0.46,
      0.5,
      s * 0.59,
      0.687,
      0.08,
      0.12,
    );
    pillow.rotation.set(0.29, s * 0.24, -s * 0.48);
    const roll = group(bed, -s * 0.62, 0.602, -0.04);
    roll.rotation.x = pi / 2;
    disk(roll, ivory, 0.099, 0.55, 0, 0, 0);
    for (const a of [-1, 1]) disk(roll, seaSilk, 0.101, 0.023, 0, a * 0.23, 0);
  }
  // A small travertine pedestal table within reach in portrait framing.
  const table = group(root, 1.38, 0, 1.59);
  disk(table, brass, 0.29, 0.035, 0, 0.02, 0);
  disk(table, walnut, 0.186, 0.42, 0, 0.23, 0);
  disk(table, brass, 0.413, 0.023, 0, 0.435, 0);
  disk(table, stone, 0.425, 0.065, 0, 0.477, 0);
  lantern(1.44, 0.51, 1.54, 0.81, 1.38);
  disk(table, brass, 0.102, 0.016, -0.19, 0.519, 0.12);
  disk(table, ivory, 0.069, 0.116, -0.19, 0.581, 0.12);
  disk(table, walnut, 0.06, 0.003, -0.19, 0.64, 0.12);
  mesh(
    table,
    new T.TorusGeometry(0.042, 0.009, 8, 24),
    ivory,
    -0.26,
    0.584,
    0.12,
  );
  planter(-1.58, 1.72, 0.75, -0.74);
  lantern(-1.11, 0, 1.43, 0.93, 1.8);
  return {
    targets,
    update(t) {
      uniforms.clock.value = t;
      for (const animate of lamps) animate(t);
    },
  };
}
