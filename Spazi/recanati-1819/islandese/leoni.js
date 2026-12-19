/*
 * Le due fiere. Modello di partenza Lion, Grab3D, dominio pubblico CC0.
 * https://grab3d.com/models/animals/lion/
 * Riduzione della mesh, profilo, armatura, pesatura e animazioni per questa scena.
 */
(function () {
  'use strict';
  const path = new URL('leoni/', document.currentScript?.src || location.href);
  const { sin, cos, PI, atan2, hypot, acos, min, max } = Math,
    tau = 2 * PI;
  const sat = (t) => min(1, max(0, t));
  const ease = (t) => ((t = sat(t)), t * t * (3 - 2 * t));
  const smooth = (a, b, t) => ease((t - a) / (b - a));
  const bump = (a, b, c, t) => smooth(a, b, t) * smooth(c, b, t);
  function geometry(T, buf) {
    const [count, indices] = new Uint32Array(buf, 0, 2);
    let pos = 8;
    function read(type, k) {
      const v = new type(buf, pos, k);
      pos += k * type.BYTES_PER_ELEMENT;
      return v;
    }
    const g = new T.BufferGeometry();
    function add(name, data, n, normalized = false) {
      g.setAttribute(name, new T.BufferAttribute(data, n, normalized));
    }
    add(
      'position',
      Float32Array.from(read(Int16Array, 3 * count), (v) => v / 16000),
      3,
    );
    add('uv', read(Uint16Array, count * 2), 2, true);
    g.setIndex(new T.BufferAttribute(read(Uint16Array, indices), 1));
    add('normal', read(Int8Array, count * 3), 3, true);
    add('skinIndex', read(Uint8Array, count * 4), 4);
    const weights = read(Uint8Array, count * 3);
    const W = new Uint8Array(4 * count);
    for (let i = 0; i < count; i++) {
      let sum = 0;
      for (let j = 0; j < 3; j++) sum += W[4 * i + j] = weights[3 * i + j];
      W[4 * i + 3] = 255 - sum;
    }
    add('skinWeight', W, 4, true);
    return g;
  }
  function shadowMap(T) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d'),
      brush = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    brush.addColorStop(0, '#100700cc');
    brush.addColorStop(0.42, '#130a0266');
    brush.addColorStop(1, '#170b0400');
    g.fillStyle = brush;
    g.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(c);
  }
  function animal(T, g, coat, shade, index) {
    const root = new T.Group(),
      model = new T.Group();
    const s = index ? 0.792 : 0.834,
      d = index ? -1 : 1;
    root.add(model);
    model.scale.setScalar(s);
    model.rotation.y = index ? PI : 0;
    const mat = new T.MeshStandardMaterial({
      map: coat,
      color: index ? 0xefd7b8 : 0xc6ac93,
      roughness: 0.92,
      metalness: 0,
      side: T.DoubleSide,
    });
    const lion = new T.SkinnedMesh(g, mat);
    lion.frustumCulled = false;
    lion.castShadow = true;
    lion.receiveShadow = true;
    model.add(lion);
    const bones = [],
      rest = [];
    function bone(x, y, z, parent = -1) {
      const b = new T.Bone(),
        r = new T.Vector3(x, y, z);
      rest.push(r);
      bones.push(b);
      b.position.copy(r);
      if (parent < 0) lion.add(b);
      else {
        bones[parent].add(b);
        b.position.sub(rest[parent]);
      }
    }
    bone(-0.61, 1.02, 0); // 0 bacino
    bone(-0.29, 1.05, 0, 0); // 1 torace
    bone(0.43, 1.16, 0, 1); // 2 collo
    bone(0.84, 1.34, 0, 2); // 3 cranio
    bone(1.1, 1.18, -0.06, 3); // 4 mandibola
    bone(-0.76, 1.13, 0.02, 0);
    bone(-1.052, 0.94, 0.01, 5);
    bone(-1.285, 0.59, -0.09, 6);
    const plane = new T.PlaneGeometry(1, 1);
    function shadow(x, w, h, opacity) {
      const m = new T.Mesh(
        plane,
        new T.MeshBasicMaterial({
          map: shade,
          transparent: true,
          opacity,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -3,
        }),
      );
      m.position.set(x, 0.012, 0);
      m.rotation.x = -PI / 2;
      m.scale.set(w, h, 1);
      model.add(m);
      return m;
    }
    const bodyShadow = shadow(0, 3.25, 1.49, 0.63),
      jawShadow = shadow(0.91, 1.58, 1.18, 0.35);
    const limbs = [];
    for (let q = 0; q < 4; q++) {
      const front = q < 2,
        z = (q % 2 ? -1 : 1) * (front ? 0.137 : 0.176),
        k = 8 + q * 4;
      const p = front
        ? [
            [0.577, 1.014],
            [0.5, 0.571],
            [0.645, 0.257],
            [0.65, 0.125],
          ]
        : [
            [-0.61, 1.031],
            [-0.423, 0.667],
            [-0.724, 0.338],
            [-0.68, 0.119],
          ];
      p.forEach(([x, y], i) => bone(x, y, z, i ? k + i - 1 : front ? 1 : 0));
      const base = [],
        length = [];
      for (let j = 1; j < 4; j++) {
        const b = bones[k + j].position;
        base.push(atan2(b.y, b.x));
        length.push(hypot(b.x, b.y));
      }
      const shadowFoot = shadow(p[3][0], 0.52, 0.34, 0.88);
      shadowFoot.position.z = z;
      limbs.push({ front, k, base, length, shadowFoot });
    }
    lion.updateMatrixWorld(true);
    lion.bind(new T.Skeleton(bones));
    // Cinematica inversa per gli appoggi. Gomiti e ginocchia flettono in versi opposti.

    function step(q, phase, stride, walk, back, front, pitch, reach, crouch, swipe) {
      const limb = limbs[q],
        { k, base, length, shadowFoot } = limb;
      const fore = limb.front;
      const u = (((phase + (q % 2) * 0.5 + (fore ? 0 : 0.205)) % 1) + 1) % 1;
      const flight = sat((u - 0.6) / 0.4);
      const x0 = rest[k + 3].x;
      const rise = walk * sin(PI * flight);
      let x = x0 + walk * stride * (0.3 - u + ease(flight));
      let y = rest[k + 3].y + rise * (fore ? 0.169 : 0.142);
      let toe = -rise * 0.29 + 0.22 * rise * flight;
      if (fore) {
        const claw = reach + (q === 0 ? 0.055 : -0.13) * swipe;
        x += claw * 0.562 + crouch * 0.132 + swipe * 0.062;
        y += claw * (q === 0 ? 0.989 : 0.776);
        toe += 0.22 * claw;
      } else {
        x -= 0.506 * reach;
        y += 0.254 * reach * reach;
        toe -= 0.93 * reach;
      }
      shadowFoot.position.x = x + 0.078;
      shadowFoot.material.opacity = 0.92 * sat(1.4 - 4.6 * y);
      const lev = fore ? front : back;
      const xS = rest[k].x + lev[0],
        yS = rest[k].y + lev[1];
      const a = length[0],
        b = length[1] + length[2] * 0.95;
      const dx = x - xS,
        dy = y - yS;
      const z = hypot(dx, dy);
      const alfa = acos(min(1, max(-1, (a * a + z * z - b * b) / (2 * a * z))));
      const theta = atan2(dy, dx) + (fore ? -1 : 1) * alfa;
      const phi = atan2(dy - a * sin(theta), dx - a * cos(theta));
      const allLower = atan2(rest[k + 3].y - rest[k + 1].y, rest[k + 3].x - rest[k + 1].x);
      const top = theta - base[0],
        bot = phi - allLower;
      bones[k].rotation.z = top - (fore ? pitch : 0);
      bones[k + 1].rotation.z = bot - top;
      bones[k + 2].rotation.z = fore ? 0 : -0.28 * bot;
      bones[k + 3].rotation.z = toe - bot * (fore ? 1 : 0.72);
      bones[k + 1].position.y = (rest[k + 1].y - rest[k].y) * max(1, z / (a + b));
      bones[k + 2].position.y = (rest[k + 2].y - rest[k + 1].y) * max(1, z / (a + b));
    }
    function pose(t) {
      const p = t - (index ? 0.71 : 0);
      const end = index ? 2.69 : 2.14;
      const delay = index ? 0.12 : 0;
      const speed = index ? 0.702 : 0.762,
        n = max(0, p - delay);
      // Velocità uniforme, poi un secondo di decelerazione davanti alla preda.
      const dist = speed * (min(n, 5.93) + 0.5 * min(1, max(0, n - 5.93)) * (1 + sat(6.93 - n)));
      const walk = 1 - smooth(5.8, 6.85, n);
      const stride = index ? 1.015 : 1.088,
        phase = dist / (s * stride) + (index ? 0.57 : 0.082);
      const compress = bump(6.3, 7.01, 7.36, p);
      const launch = smooth(6.998, 7.904, p);
      const reach = bump(7.028, 7.475, 7.967, p) * (index ? 0.262 : 1),
        swipe = bump(7.31, 7.6, 7.827, p);
      // Primo contatto dopo 7,45 s. Il secondo leone segue la caduta dell’uomo.
      const fallen = index ? smooth(7.38, 8.065, p) : smooth(7.59, 8.21, p);
      const final = index ? 2.047 : 0.346;
      const pull = fallen * sin(t * 5.44 + index * 1.44);
      const zz = index ? -0.424 : 0.461;
      root.position.set(
        d * (-end - speed * 6.43 + dist + (end - final) * launch + 0.026 * pull),
        0,
        zz +
          (-1.12 * (1 - launch) * (1 - 0.93 * sat(n / 6)) + (index ? 0.314 : -0.228) * launch) +
          0.031 * walk * sin(phase * tau),
      );
      model.rotation.y =
        (index ? PI : 0) +
        d * (-0.135 * (1 - launch) + (index ? 0.048 : 0.19) * launch) +
        0.03 * walk * sin(phase * tau);
      const back = [
        0,
        0.02 * walk * cos(phase * 2 * tau) - 0.079 - 0.095 * compress + 0.185 * reach * reach - 0.014 * fallen,
      ];
      const pitch =
        0.026 * walk * sin(2 * tau * phase + 0.98) -
        0.037 -
        0.093 * compress +
        0.294 * reach -
        0.265 * fallen +
        0.015 * pull;
      const front = [
        (cos(pitch) - 1) * (0.577 + 0.29) + 0.036 * sin(pitch),
        back[1] + sin(pitch) * (0.577 + 0.29) + 0.036 * (1 - cos(pitch)),
      ];
      const br = 0.022 * sin(4.15 * t + index);
      bones[0].position.y = rest[0].y + back[1];
      bones[1].rotation.z = pitch;
      bones[2].rotation.z =
        -0.199 +
        br +
        0.032 * walk * cos(phase * tau * 2 - 0.22) -
        0.078 * compress +
        0.102 * reach -
        0.41 * fallen +
        0.084 * pull;
      bones[3].rotation.z =
        0.154 - 0.04 * walk * sin(phase * 2 * tau) - 0.118 * reach - 0.134 * fallen + 0.073 * pull;
      bones[3].rotation.y =
        (index ? -0.33 : -0.287) * (1 - launch) +
        (index ? -0.426 : -0.137) * launch +
        0.084 * sin(p * 1.65 + index) +
        0.128 * fallen * cos(t * 4.8);
      bones[4].rotation.z =
        -0.029 - 0.024 * sin(4 * t) - 0.25 * reach - 0.116 * fallen * (0.52 + 0.47 * sin(5.44 * t + 2 * index));
      bones[5].rotation.set(
        0.134 * sin(phase * tau) + 0.14 * reach,
        0.186 * sin(1.96 * t + index),
        0.128 - 0.34 * reach,
      );
      bones[6].rotation.y = 0.323 * sin(1.96 * t + index - 0.7);
      bones[7].rotation.x = 0.45 * sin(2 * t - 0.85) + 0.32 * fallen;
      for (let i = 0; i < 4; i++)
        step(i, phase, stride, walk, back, front, pitch, reach, fallen + compress, swipe);
      jawShadow.material.opacity = 0.37 + 0.29 * fallen - 0.25 * reach;
      bodyShadow.material.opacity = 0.56 + 0.12 * fallen - 0.21 * reach;
    }
    return { root, pose };
  }
  window.creaLeoni = async function (T) {
    const loader = new T.TextureLoader();
    const [buf, tex] = await Promise.all([
      fetch(new URL('leone.bin', path)).then((r) => {
        if (!r.ok) throw Error('Leoni ' + r.status);
        return r.arrayBuffer();
      }),
      loader.loadAsync(new URL('pelliccia.jpg', path).href),
    ]);
    tex.flipY = false;
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    const g = geometry(T, buf),
      shade = shadowMap(T),
      root = new T.Group();
    const pack = [0, 1].map((n) => animal(T, g, tex, shade, n));
    pack.forEach((l) => root.add(l.root));
    function pose(t) {
      root.visible = t >= 0;
      if (root.visible) pack.forEach((l) => l.pose(t));
    }
    pose(0);
    return { root, pose };
  };
})();
