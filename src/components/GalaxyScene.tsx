import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const N = 7000;

function gauss(std: number) {
  let u = 0, v = 0;
  while (!u) u = Math.random();
  while (!v) v = Math.random();
  return std * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function smooth(t: number) {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

function makeSpriteTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0,   'rgba(255,255,255,1)');
  g.addColorStop(0.35,'rgba(255,255,255,0.7)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.2)');
  g.addColorStop(1,   'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

// ── Shape generators ──────────────────────────────────────────────────────────

function rocketShape(): { pos: Float32Array; col: Float32Array } {
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  let i = 0;

  const put = (x: number, y: number, z: number, r: number, g: number, b: number) => {
    if (i >= N) return;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b;
    i++;
  };

  const S = 1.7;

  // Body cylinder
  const bodyN = Math.floor(N * 0.28);
  for (let j = 0; j < bodyN; j++) {
    const th = Math.random() * Math.PI * 2;
    const y = (-100 + Math.random() * 180) * S;
    const r = (30 + gauss(1.5)) * S;
    put(r * Math.cos(th), y, r * Math.sin(th), 0.78, 0.82, 0.9);
  }

  // Nose cone
  const coneN = Math.floor(N * 0.14);
  for (let j = 0; j < coneN; j++) {
    const t = Math.random();
    const y = (80 + t * 90) * S;
    const r = Math.max(0, (30 * (1 - t) + gauss(1))) * S;
    const th = Math.random() * Math.PI * 2;
    put(r * Math.cos(th), y, r * Math.sin(th), 0.85, 0.88, 0.95);
  }

  // 3 fins
  for (let f = 0; f < 3; f++) {
    const baseAng = (f * Math.PI * 2) / 3;
    const finN = Math.floor(N * 0.065);
    for (let j = 0; j < finN; j++) {
      const ht = Math.random();
      const wt = Math.random();
      const y = (-100 + ht * 90 * (1 - wt * 0.35)) * S;
      const r = (30 + wt * 62 * (1 - ht * 0.55)) * S;
      const th = baseAng + (Math.random() - 0.5) * 0.09;
      put(r * Math.cos(th), y, r * Math.sin(th), 0.65, 0.72, 0.85);
    }
  }

  // Engine bell
  const bellN = Math.floor(N * 0.09);
  for (let j = 0; j < bellN; j++) {
    const t = Math.random();
    const y = (-100 - t * 55) * S;
    const r = (22 + t * 20 + gauss(1.2)) * S;
    const th = Math.random() * Math.PI * 2;
    put(r * Math.cos(th), y, r * Math.sin(th), 0.6, 0.65, 0.75);
  }

  // Exhaust plume — orange/yellow fire
  while (i < N) {
    const t = ((i - (N * 0.76)) / (N * 0.24));
    const y = (-155 - t * 120) * S;
    const spread = (18 + t * 60) * S;
    const px = gauss(spread * 0.45);
    const pz = gauss(spread * 0.45);
    // hot core = white-yellow, outer = orange-red
    const heat = 1 - Math.min(1, Math.sqrt(px * px + pz * pz) / (spread * 0.8));
    put(px, y, pz, 1, 0.55 + heat * 0.45, heat * 0.2);
  }

  return { pos, col };
}

function satelliteShape(): { pos: Float32Array; col: Float32Array } {
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  let i = 0;

  const put = (x: number, y: number, z: number, r: number, g: number, b: number) => {
    if (i >= N) return;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b;
    i++;
  };

  const S = 1.5;

  // Central body — box surface
  const bodyN = Math.floor(N * 0.12);
  for (let j = 0; j < bodyN; j++) {
    const face = Math.floor(Math.random() * 6);
    let x = 0, y = 0, z = 0;
    if      (face === 0) { x =  32; y = (Math.random() - 0.5) * 80; z = (Math.random() - 0.5) * 55; }
    else if (face === 1) { x = -32; y = (Math.random() - 0.5) * 80; z = (Math.random() - 0.5) * 55; }
    else if (face === 2) { x = (Math.random() - 0.5) * 64; y =  40; z = (Math.random() - 0.5) * 55; }
    else if (face === 3) { x = (Math.random() - 0.5) * 64; y = -40; z = (Math.random() - 0.5) * 55; }
    else if (face === 4) { x = (Math.random() - 0.5) * 64; y = (Math.random() - 0.5) * 80; z =  27; }
    else                { x = (Math.random() - 0.5) * 64; y = (Math.random() - 0.5) * 80; z = -27; }
    put(x * S, y * S, z * S, 0.75, 0.78, 0.82);
  }

  // Solar panels (left and right)
  const solarN = Math.floor(N * 0.32);
  for (let j = 0; j < solarN; j++) {
    const side = j < solarN / 2 ? -1 : 1;
    const x = (32 + Math.random() * 175) * S * side;
    const y = (Math.random() - 0.5) * 78 * S;
    const z = gauss(1.5) * S;
    // Blue solar cells with gold grid lines
    const isGrid = Math.random() < 0.15;
    put(x, y, z, isGrid ? 0.9 : 0.22, isGrid ? 0.75 : 0.42, isGrid ? 0.2 : 0.88);
  }

  // Dish parabola
  const dishN = Math.floor(N * 0.18);
  for (let j = 0; j < dishN; j++) {
    const r = Math.sqrt(Math.random()) * 65;
    const th = Math.random() * Math.PI * 2;
    const dx = r * Math.cos(th);
    const dy = r * Math.sin(th);
    const dz = 27 + (r * r) / 200;
    put(dx * S, (dy + 45) * S, dz * S, 0.88, 0.72, 0.18);
  }

  // Dish support strut
  const strutN = Math.floor(N * 0.06);
  for (let j = 0; j < strutN; j++) {
    const t = j / strutN;
    put(gauss(2) * S, (40 + t * 45) * S, (27 + t * 20) * S, 0.7, 0.72, 0.75);
  }

  // Antennas sticking out
  while (i < N) {
    const which = Math.floor(Math.random() * 4);
    const t = Math.random();
    if      (which === 0) put(gauss(3) * S, (-40 - t * 70) * S, gauss(3) * S, 0.8, 0.82, 0.85);
    else if (which === 1) put(gauss(3) * S, (40 + t * 50) * S, gauss(3) * S, 0.8, 0.82, 0.85);
    else if (which === 2) put((-32 - t * 30) * S, gauss(5) * S, gauss(3) * S, 0.72, 0.75, 0.78);
    else                  put((32 + t * 30) * S, gauss(5) * S, gauss(3) * S, 0.72, 0.75, 0.78);
  }

  return { pos, col };
}

function whaleShape(): { pos: Float32Array; col: Float32Array } {
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  let i = 0;

  const put = (x: number, y: number, z: number, r: number, g: number, b: number) => {
    if (i >= N) return;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b;
    i++;
  };

  const S = 1.0;

  // Main body — ellipsoid tapering toward tail
  const bodyN = Math.floor(N * 0.48);
  for (let j = 0; j < bodyN; j++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    let x = 230 * Math.sin(ph) * Math.cos(th);
    let y = 68 * Math.sin(ph) * Math.sin(th);
    let z = 72 * Math.cos(ph);
    const taper = Math.max(0.15, (x + 230) / 460);
    y *= taper;
    z *= taper;
    y -= 4;
    const belly = y < -15;
    put(x * S, y * S, z * S,
      belly ? 0.38 : 0.12,
      belly ? 0.62 : 0.32,
      belly ? 0.72 : 0.52);
  }

  // Head bulge
  const headN = Math.floor(N * 0.1);
  for (let j = 0; j < headN; j++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    const x = (215 + 45 * Math.abs(Math.sin(ph))) * S;
    const y = (52 * Math.sin(ph) * Math.sin(th) - 2) * S;
    const z = (58 * Math.cos(ph)) * S;
    put(x, y, z, 0.14, 0.34, 0.55);
  }

  // Tail flukes
  const flukeN = Math.floor(N * 0.11);
  for (let j = 0; j < flukeN; j++) {
    const side = j < flukeN / 2 ? 1 : -1;
    const t = Math.random();
    const x = (-210 - t * 65) * S;
    const y = (side * (12 + t * 95) + gauss(4)) * S;
    const z = gauss(3.5) * S;
    put(x, y, z, 0.10, 0.28, 0.48);
  }

  // Pectoral fins
  const pecN = Math.floor(N * 0.14);
  for (let j = 0; j < pecN; j++) {
    const side = j < pecN / 2 ? 1 : -1;
    const t = Math.random();
    const s = Math.random();
    const x = (90 - t * 130 + gauss(6)) * S;
    const z = (side * (55 + s * 85) + gauss(5)) * S;
    const y = (side * 4 - s * 22 + gauss(5)) * S;
    put(x, y, z, 0.10, 0.30, 0.50);
  }

  // Dorsal fin
  const dorsalN = Math.floor(N * 0.06);
  for (let j = 0; j < dorsalN; j++) {
    const t = Math.random();
    const x = (-20 - t * 70) * S;
    const y = (70 + t * 45 * (1 - t * 0.5) + gauss(2.5)) * S;
    const z = gauss(3.5) * S;
    put(x, y, z, 0.18, 0.40, 0.62);
  }

  // Bioluminescent spots
  while (i < N) {
    const x = gauss(160) * S;
    const tp = Math.max(0.1, (x / 160 + 1) / 2);
    const y = gauss(55 * tp) * S;
    const z = gauss(60 * tp) * S;
    put(x, y, z, 0.15, 0.88, 0.72);
  }

  return { pos, col };
}

// ── Component ────────────────────────────────────────────────────────────────

export default function GalaxyScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    Object.assign(renderer.domElement.style, {
      position: 'fixed', top: '0', left: '0',
      width: '100vw', height: '100vh',
      zIndex: '1', pointerEvents: 'none',
    });
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 1, 6000);
    camera.position.set(0, 0, 560);

    const tex = makeSpriteTex();

    // Build all three shapes up front
    const A = rocketShape();
    const B = satelliteShape();
    const C = whaleShape();

    // Working buffers (lerped each frame)
    const curPos = new Float32Array(A.pos);
    const curCol = new Float32Array(A.col);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(curPos, 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(curCol, 3));

    const mat = new THREE.PointsMaterial({
      size: 2.6,
      map: tex,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const cloud = new THREE.Points(geo, mat);
    scene.add(cloud);

    // State
    let scrollY = 0;
    let mouseX = 0, mouseY = 0;
    let lerpX = 0, lerpY = 0;
    let cloudPosX = 160; // smoothly lerped x position

    const onScroll = () => { scrollY = window.scrollY; };
    const onMouse  = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('scroll',   onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse);
    window.addEventListener('resize',   onResize);

    const start = performance.now();
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = (performance.now() - start) / 1000;
      const vh = window.innerHeight;

      // ── Scroll phase calculation ──────────────────────────
      // 0–1 vh  : rocket shown (hero)
      // 1–3 vh  : rocket → satellite morph (services)
      // 3–5 vh  : satellite shown
      // 5–7 vh  : satellite → whale morph
      // 7+ vh   : whale

      let posA: Float32Array, posB: Float32Array;
      let colA: Float32Array, colB: Float32Array;
      let morphT = 0;
      let phase = 0;

      if (scrollY < vh) {
        posA = A.pos; posB = A.pos; colA = A.col; colB = A.col;
        morphT = 0; phase = 0;
      } else if (scrollY < 3 * vh) {
        posA = A.pos; posB = B.pos; colA = A.col; colB = B.col;
        morphT = smooth((scrollY - vh) / (2 * vh));
        phase = 1;
      } else if (scrollY < 5 * vh) {
        posA = B.pos; posB = B.pos; colA = B.col; colB = B.col;
        morphT = 0; phase = 2;
      } else if (scrollY < 7 * vh) {
        posA = B.pos; posB = C.pos; colA = B.col; colB = C.col;
        morphT = smooth((scrollY - 5 * vh) / (2 * vh));
        phase = 3;
      } else {
        posA = C.pos; posB = C.pos; colA = C.col; colB = C.col;
        morphT = 0; phase = 4;
      }

      // Lerp positions & colors
      for (let k = 0; k < N * 3; k++) {
        curPos[k] = posA[k] + (posB[k] - posA[k]) * morphT;
        curCol[k] = colA[k] + (colB[k] - colA[k]) * morphT;
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.color.needsUpdate    = true;

      // ── Galaxy position / rotation ─────────────────────────
      // Rocket/satellite: right-of-center (160). Whale: center (0).
      // Encode the target per phase — phase 3 slides from 160→0 as morphT progresses.
      const targetX = phase <= 2 ? 160
        : phase === 3 ? 160 * (1 - morphT)
        : 0;
      cloudPosX += (targetX - cloudPosX) * 0.04; // smooth lerp, never instant
      cloud.position.x = cloudPosX;
      cloud.position.y = 0;

      // Rocket stands tall, satellite is wide, whale swims horizontal
      const targetRotZ = phase === 0 ? 0
        : phase === 1 ? (Math.PI / 2) * morphT
        : phase <= 2  ? Math.PI / 2
        : phase === 3 ? Math.PI / 2
        : Math.PI / 2;

      cloud.rotation.z += (targetRotZ - cloud.rotation.z) * 0.05;
      cloud.rotation.y  = t * (phase >= 3 ? 0.04 : 0.07);
      cloud.rotation.x  = Math.sin(t * 0.035) * 0.15;

      // Mouse parallax
      lerpX += (mouseX * 0.28 - lerpX) * 0.04;
      lerpY += (mouseY * 0.28 - lerpY) * 0.04;
      scene.rotation.x = lerpY;
      scene.rotation.y = lerpX;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll',   onScroll);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize',   onResize);
      tex.dispose(); geo.dispose(); mat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none' }} />;
}
