import * as THREE from 'three';

/** Procedural 3D-cartoon avatar. Framework-free: use it with plain three.js or R3F. */

const C = {
  skin: '#f2bd96',
  skinDark: '#dc9c78',
  lip: '#d08780',
  hair: '#1b191d',
  suit: '#1b2850',
  suitDark: '#141e3e',
  lapel: '#2a3d75',
  shirt: '#f7f8fc',
  tie: '#27427c',
  iris: '#3a2015',
  white: '#fdfcfa',
};

const mat = (color: string, roughness = 0.65, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness, ...extra });

function mesh(
  g: THREE.BufferGeometry,
  m: THREE.Material,
  parent: THREE.Object3D,
  p: [number, number, number] = [0, 0, 0],
  s: [number, number, number] = [1, 1, 1],
  r: [number, number, number] = [0, 0, 0],
) {
  const o = new THREE.Mesh(g, m);
  o.position.set(...p);
  o.scale.set(...s);
  o.rotation.set(...r);
  o.castShadow = o.receiveShadow = true;
  parent.add(o);
  return o;
}

const sphere = (r = 1, w = 48, h = 36) => new THREE.SphereGeometry(r, w, h);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Smooth tube with a varying radius and rounded ends. */
function limb(points: THREE.Vector3[], radii: number[], m: THREE.Material, parent: THREE.Object3D) {
  const curve = new THREE.CatmullRomCurve3(points);
  const N = 48,
    R = 24;
  const radiusAt = (t: number) => {
    const f = t * (radii.length - 1),
      i = Math.min(Math.floor(f), radii.length - 2);
    return THREE.MathUtils.lerp(radii[i], radii[i + 1], f - i);
  };
  const g = new THREE.TubeGeometry(curve, N, 1, R, false);
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i <= N; i++) {
    const c = curve.getPointAt(i / N),
      r = radiusAt(i / N);
    for (let j = 0; j <= R; j++) {
      const k = i * (R + 1) + j;
      const v = V(pos.getX(k), pos.getY(k), pos.getZ(k)).sub(c).multiplyScalar(r).add(c);
      pos.setXYZ(k, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  mesh(g, m, parent);
  mesh(sphere(radii[0], 24, 18), m, parent, points[0].toArray());
  mesh(sphere(radii[radii.length - 1], 24, 18), m, parent, points[points.length - 1].toArray());
}

/* ---------------- torso ---------------- */
// [height, half-width, half-depth]
const PROFILE: [number, number, number][] = [
  [-2.6, 0.98, 0.52],
  [-1.9, 0.94, 0.52],
  [-1.2, 1.04, 0.57],
  [-0.65, 1.17, 0.57],
  [-0.3, 1.2, 0.52],
  [-0.08, 1.04, 0.46],
  [0.08, 0.7, 0.4],
  [0.2, 0.36, 0.32],
];
function section(y: number) {
  let i = 0;
  while (i < PROFILE.length - 2 && y > PROFILE[i + 1][0]) i++;
  const a = PROFILE[i],
    b = PROFILE[i + 1];
  const t = THREE.MathUtils.clamp((y - a[0]) / (b[0] - a[0]), 0, 1);
  return {
    w: THREE.MathUtils.lerp(a[1], b[1], t),
    d: THREE.MathUtils.lerp(a[2], b[2], t),
  };
}
const EXP = 0.75; // squareness of the chest
const frontZ = (x: number, y: number) => {
  const { w, d } = section(y);
  const u = Math.min(Math.abs(x) / w, 0.999);
  return d * Math.pow(1 - Math.pow(u, 2 / EXP), EXP / 2);
};

function torsoGeometry() {
  const H = 70,
    R = 72,
    pos: number[] = [],
    idx: number[] = [];
  const y0 = PROFILE[0][0],
    y1 = PROFILE[PROFILE.length - 1][0];
  const pw = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), EXP);
  for (let i = 0; i <= H; i++) {
    const y = y0 + ((y1 - y0) * i) / H,
      { w, d } = section(y);
    for (let j = 0; j <= R; j++) {
      const a = (j / R) * Math.PI * 2;
      pos.push(w * pw(Math.sin(a)), y, d * pw(Math.cos(a)));
    }
  }
  for (let i = 0; i < H; i++)
    for (let j = 0; j < R; j++) {
      const a = i * (R + 1) + j,
        b = a + R + 1;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** A flat shape draped over the chest. rows = [y, xLeft, xRight] from bottom to top. */
function drape(
  rows: [number, number, number][],
  lift: number,
  m: THREE.Material,
  parent: THREE.Object3D,
) {
  const S = 10,
    U = 16,
    pos: number[] = [],
    uv: number[] = [],
    idx: number[] = [];
  let n = 0;
  for (let r = 0; r < rows.length - 1; r++)
    for (let s = 0; s <= (r === rows.length - 2 ? S : S - 1); s++) {
      const t = s / S,
        a = rows[r],
        b = rows[r + 1];
      const y = a[0] + (b[0] - a[0]) * t;
      const l = a[1] + (b[1] - a[1]) * t,
        rt = a[2] + (b[2] - a[2]) * t;
      for (let u = 0; u <= U; u++) {
        const x = l + ((rt - l) * u) / U;
        pos.push(x, y, frontZ(x, y) + lift);
        uv.push(x, y);
      }
      n++;
    }
  for (let i = 0; i < n - 1; i++)
    for (let j = 0; j < U; j++) {
      const a = i * (U + 1) + j,
        b = a + U + 1;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return mesh(g, m, parent);
}

function tieTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d')!;
  x.fillStyle = C.tie;
  x.fillRect(0, 0, 64, 64);
  x.fillStyle = '#b9ccf0';
  for (const [a, b] of [
    [16, 16],
    [48, 48],
  ]) {
    x.beginPath();
    x.arc(a, b, 5, 0, 7);
    x.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(11, 11);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buildBody() {
  const body = new THREE.Group();
  const suit = mat(C.suit, 0.78),
    dark = mat(C.suitDark, 0.8);
  const lapel = mat(C.lapel, 0.7, { side: THREE.DoubleSide });
  const shirt = mat(C.shirt, 0.6, { side: THREE.DoubleSide });
  const skin = mat(C.skin, 0.55);

  mesh(torsoGeometry(), suit, body);

  // shirt V and tie
  drape(
    [
      [-1.0, -0.02, 0.02],
      [0.14, -0.35, 0.35],
      [0.2, -0.3, 0.3],
    ],
    0.012,
    shirt,
    body,
  );
  const tie = new THREE.MeshPhysicalMaterial({
    map: tieTexture(),
    roughness: 0.5,
    side: THREE.DoubleSide,
  });
  drape(
    [
      [-1.02, -0.02, 0.02],
      [-0.85, -0.14, 0.14],
      [-0.14, -0.07, 0.07],
    ],
    0.04,
    tie,
    body,
  );
  drape(
    [
      [-0.17, -0.07, 0.07],
      [0.08, -0.12, 0.12],
    ],
    0.075,
    tie,
    body,
  );

  for (const s of [-1, 1]) {
    const row = (y: number, inner: number, outer: number): [number, number, number] =>
      s < 0 ? [y, -outer, -inner] : [y, inner, outer];
    drape(
      [
        row(-1.12, 0, 0.02),
        row(-0.3, 0.2, 0.55),
        row(-0.16, 0.25, 0.48),
        row(-0.11, 0.27, 0.6),
        row(0.17, 0.3, 0.44),
      ],
      0.045,
      lapel,
      body,
    );
    // shirt collar points
    const c = new THREE.BufferGeometry();
    const p = (x: number, y: number, lift: number) => [s * x, y, frontZ(x, y) + lift];
    c.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [...p(0.3, 0.27, 0.04), ...p(0.03, 0.08, 0.11), ...p(0.22, -0.08, 0.075)],
        3,
      ),
    );
    c.computeVertexNormals();
    mesh(c, shirt, body);
  }
  // shirt collar band around the neck
  mesh(new THREE.CylinderGeometry(0.335, 0.37, 0.2, 48, 1, true), shirt, body, [0, 0.24, 0]);

  // crossed arms
  const armR = [0.29, 0.25, 0.215];
  limb([V(-0.98, -0.35, 0), V(-1.19, -1.45, 0.28), V(-0.8, -1.65, 0.66)], armR, suit, body);
  limb([V(0.98, -0.35, 0), V(1.19, -1.45, 0.28), V(0.8, -1.65, 0.66)], armR, suit, body);
  limb(
    [V(0.85, -1.66, 0.64), V(0.1, -1.5, 0.74), V(-0.66, -1.29, 0.6)],
    [0.24, 0.205, 0.16],
    dark,
    body,
  );
  limb(
    [V(-0.85, -1.66, 0.64), V(-0.05, -1.62, 0.93), V(0.64, -1.37, 0.82)],
    [0.245, 0.215, 0.165],
    suit,
    body,
  );

  // cuff + hand with fingers resting on the upper arm
  mesh(
    new THREE.CylinderGeometry(0.162, 0.162, 0.09, 32),
    shirt,
    body,
    [0.67, -1.355, 0.81],
    [1, 1, 1],
    [0, 0, -1.12],
  );
  mesh(sphere(0.15), skin, body, [0.78, -1.3, 0.78], [1.15, 0.9, 0.7], [0, 0, 0.45]);
  for (let i = 0; i < 4; i++) {
    const y = -1.18 - i * 0.082;
    limb(
      [V(0.8, y - 0.06, 0.82), V(0.98, y + 0.02, 0.73), V(1.11 - i * 0.012, y + 0.07, 0.56)],
      [0.048, 0.044, 0.037],
      skin,
      body,
    );
  }
  // sleeve buttons
  for (let i = 0; i < 4; i++)
    mesh(
      sphere(0.035, 16, 12),
      mat('#0b1024', 0.3),
      body,
      [-0.42 + i * 0.085, -1.73 + i * 0.012, 1.08],
      [1, 1, 0.5],
    );
  // pocket welt
  drape(
    [
      [-0.82, 0.48, 0.86],
      [-0.75, 0.48, 0.86],
    ],
    0.018,
    lapel,
    body,
  );

  return body;
}

/* ---------------- head ---------------- */
const jaw = (y: number) => {
  const S = THREE.MathUtils.smoothstep;
  return 1 + 0.005 * S(-y, 0, 0.45) - 0.21 * S(-y, 0.45, 1);
};

function headGeometry() {
  const g = sphere(1, 96, 72);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    // fuller cheeks and a broad, rounded-square jaw
    const t = jaw(y);
    x *= t;
    const low = THREE.MathUtils.smoothstep(-y, 0, 1);
    z *= 1 - 0.1 * low * (z < 0 ? 2.5 : 0.25);
    const flat = y < -0.8 ? -0.8 + (y + 0.8) * 0.65 : y; // flatter chin
    p.setXYZ(i, x * 0.66, flat * 0.8, z * 0.63);
  }
  g.computeVertexNormals();
  return g;
}

/** Short side hair + swept-up quiff, shaped from a sphere shell. */
function hairGeometry() {
  const g = sphere(1, 220, 160);
  const p = g.attributes.position as THREE.BufferAttribute;
  const S = THREE.MathUtils.smoothstep;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const front = S(z, -0.1, 0.65);
    const side = S(Math.abs(x), 0.66, 0.9);
    // fringe dips on the forehead just left of centre, temples stay square
    let line = THREE.MathUtils.lerp(-0.22, 0.6, front);
    line -= 0.13 * Math.exp(-((x + 0.3) ** 2) / 0.025) * front;
    line += 0.05 * S(x, -0.1, 0.5) * front;
    line = THREE.MathUtils.lerp(line, 0.02, side * S(z, -0.25, 0.35));
    const cover = S(y, line - 0.025, line + 0.025);
    const top = S(y, 0.5, 0.95);
    const sweep = Math.exp(-((x - 0.08) ** 2) / 0.3) * S(z, -0.2, 0.6) * S(y, 0.5, 0.82);
    const part = Math.exp(-((x + 0.42) ** 2) / 0.0025) * top;
    const strands =
      0.007 * Math.sin((y - x * 0.7) * 55 + z * 12) * top + 0.004 * Math.sin(x * 90 + y * 25);
    const k =
      cover < 0.001
        ? 0.94
        : 0.985 + cover * (0.035 + 0.05 * top + 0.08 * sweep - 0.04 * part + strands);
    const t = jaw(y);
    p.setXYZ(
      i,
      x * 0.66 * k * t,
      y * 0.79 * k + 0.05 * sweep * cover,
      z * 0.63 * k + 0.02 * sweep * cover,
    );
  }
  g.computeVertexNormals();
  return g;
}

function buildHead() {
  const head = new THREE.Group(); // origin = neck pivot
  const inner = new THREE.Group();
  inner.position.set(0, 0.66, 0.04);
  head.add(inner);

  const skin = mat(C.skin, 0.55, {
    sheen: 0.4,
    sheenColor: new THREE.Color('#ff9d7a'),
  });
  const hair = mat(C.hair, 0.6, { specularIntensity: 0.4 });
  const white = mat(C.white, 0.3),
    iris = mat(C.iris, 0.2),
    black = mat('#090608', 0.15);
  const lip = mat(C.lip, 0.45),
    shade = mat(C.skinDark, 0.6);
  const glint = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  mesh(headGeometry(), skin, inner);
  mesh(hairGeometry(), hair, inner);

  const eyes: THREE.Group[] = [],
    lids: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    // ears
    mesh(
      sphere(1),
      skin,
      inner,
      [s * 0.69, -0.04, -0.02],
      [0.11, 0.19, 0.1],
      [0, s * 0.05, -s * 0.12],
    );
    mesh(
      sphere(1),
      shade,
      inner,
      [s * 0.72, -0.05, 0.065],
      [0.045, 0.11, 0.045],
      [0, s * 0.05, -s * 0.12],
    );

    // eye: white, rotating iris, blinking lid
    const socket = new THREE.Group();
    socket.position.set(s * 0.255, 0.0, 0.546);
    socket.rotation.y = s * 0.2;
    socket.scale.set(0.93, 0.62, 0.55);
    inner.add(socket);
    mesh(sphere(0.135), white, socket);
    const ball = new THREE.Group();
    socket.add(ball);
    eyes.push(ball);
    mesh(sphere(0.074), iris, ball, [0, 0, 0.098], [1.08, 1.3, 0.55]);
    mesh(sphere(0.04), black, ball, [0, 0, 0.131], [1.05, 1.35, 0.45]);
    mesh(sphere(0.017, 12, 8), glint, ball, [0.028, 0.034, 0.15]);
    const lid = new THREE.Group();
    socket.add(lid);
    lids.push(lid);
    const cap = () => new THREE.SphereGeometry(0.147, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5);
    mesh(cap(), skin, lid);
    mesh(
      new THREE.TorusGeometry(0.147, 0.011, 8, 40, Math.PI),
      black,
      lid,
      [0, 0, 0],
      [1, 1, 1],
      [Math.PI / 2, 0, 0],
    );
    lid.userData.open = -0.5;
    lid.rotation.x = -0.5;

    // eyebrow
    limb(
      [V(s * 0.12, 0.165, 0.615), V(s * 0.28, 0.2, 0.605), V(s * 0.42, 0.185, 0.525)],
      [0.015, 0.016, 0.006],
      mat('#4a342c', 0.9),
      inner,
    );
  }

  // short, soft nose with a wider tip
  limb([V(0, 0.04, 0.57), V(0, -0.17, 0.64)], [0.025, 0.05], skin, inner);
  mesh(sphere(0.075), skin, inner, [0, -0.19, 0.615], [1.05, 0.85, 0.9]);
  for (const s of [-1, 1])
    mesh(sphere(0.055), skin, inner, [s * 0.083, -0.2, 0.597], [1, 0.85, 0.85]);

  // closed, relaxed smile with a fuller lower lip
  limb(
    [
      V(-0.185, -0.355, 0.562),
      V(-0.075, -0.372, 0.605),
      V(0, -0.378, 0.61),
      V(0.075, -0.372, 0.605),
      V(0.185, -0.355, 0.562),
    ],
    [0.006, 0.031, 0.027, 0.031, 0.006],
    lip,
    inner,
  );
  limb(
    [V(-0.11, -0.408, 0.575), V(0, -0.425, 0.592), V(0.11, -0.408, 0.575)],
    [0.012, 0.04, 0.012],
    lip,
    inner,
  );
  limb(
    [V(-0.175, -0.361, 0.585), V(0, -0.394, 0.636), V(0.175, -0.361, 0.585)],
    [0.004, 0.006, 0.004],
    shade,
    inner,
  );

  return { head, eyes, lids };
}

/* ---------------- assembly + animation ---------------- */
export function createAvatar() {
  const root = new THREE.Group();
  const body = buildBody();
  const { head, eyes, lids } = buildHead();
  const neck = mesh(
    new THREE.CylinderGeometry(0.29, 0.31, 0.62, 48),
    mat(C.skin, 0.6),
    body,
    [0, 0.38, 0],
  );
  neck.castShadow = false;
  head.position.set(0, 0.42, 0);
  head.scale.setScalar(1.0);
  root.add(body, head);
  root.position.y = 0.14;

  let blinkAt = 2;
  /** look.x / look.y are in -1..1 (right / up are positive). */
  function update(look: { x: number; y: number }, time: number, delta: number) {
    const d = THREE.MathUtils.damp;
    const x = THREE.MathUtils.clamp(look.x, -1, 1),
      y = THREE.MathUtils.clamp(look.y, -1, 1);
    head.rotation.y = d(head.rotation.y, x * 0.6, 6, delta);
    head.rotation.x = d(head.rotation.x, -y * 0.32, 6, delta);
    head.rotation.z = d(head.rotation.z, -x * 0.06, 4, delta);
    body.rotation.y = d(body.rotation.y, x * 0.1, 3, delta);
    for (const e of eyes) {
      e.rotation.y = d(e.rotation.y, x * 0.28, 14, delta);
      e.rotation.x = d(e.rotation.x, -y * 0.22, 14, delta);
    }
    const t = time - blinkAt;
    const closed = t > 0 && t < 0.16 ? Math.sin((t / 0.16) * Math.PI) : 0;
    if (t > 0.16) blinkAt = time + 2 + Math.random() * 3;
    for (const l of lids) l.rotation.x = THREE.MathUtils.lerp(l.userData.open, Math.PI / 2, closed);
    root.position.y = 0.14 + Math.sin(time * 1.6) * 0.012; // breathing
  }

  return { object: root, update };
}
