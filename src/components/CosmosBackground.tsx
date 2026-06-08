import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function gauss(std: number): number {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return std * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function makeParticleTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0,   'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.8)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.2)');
  grad.addColorStop(1,   'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

const WARM: THREE.Color[] = [
  new THREE.Color('#ffd878'),
  new THREE.Color('#ffb040'),
  new THREE.Color('#ff9850'),
  new THREE.Color('#ffe8b0'),
  new THREE.Color('#ffffff'),
];
const COOL: THREE.Color[] = [
  new THREE.Color('#3878ff'),
  new THREE.Color('#60a8ff'),
  new THREE.Color('#7080ff'),
  new THREE.Color('#a8c8ff'),
  new THREE.Color('#ffffff'),
];

export default function CosmosBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    Object.assign(renderer.domElement.style, {
      position: 'fixed', top: '0', left: '0',
      width: '100vw', height: '100vh',
      zIndex: '0', pointerEvents: 'none',
    });
    mount.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#06070f');

    // Camera
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 1, 6000);
    camera.position.set(80, 0, 520);

    // Particle texture
    const tex = makeParticleTexture();

    // ── Galaxy cloud ──────────────────────────────────────────
    const GALAXY_COUNT = 9000;
    const gPos = new Float32Array(GALAXY_COUNT * 3);
    const gCol = new Float32Array(GALAXY_COUNT * 3);

    for (let i = 0; i < GALAXY_COUNT; i++) {
      // Three concentric shells — core / mid / outer
      const shell = Math.random();
      let sx: number, syz: number;
      if      (shell < 0.35) { sx = 100; syz = 42; }
      else if (shell < 0.70) { sx = 200; syz = 78; }
      else                   { sx = 320; syz = 118; }

      const x = gauss(sx);
      const y = gauss(syz);
      const z = gauss(syz);

      gPos[i * 3]     = x;
      gPos[i * 3 + 1] = y;
      gPos[i * 3 + 2] = z;

      // Warm on positive-X side, cool on negative-X
      const t = Math.max(0, Math.min(1, x / 280 * 0.5 + 0.5));
      const palette = t > 0.5 ? WARM : COOL;
      const base = palette[Math.floor(Math.random() * palette.length)].clone();

      // Dim outer particles slightly
      const dist = Math.sqrt(x * x + y * y + z * z);
      const fade = Math.max(0.3, 1 - dist / 420);

      gCol[i * 3]     = base.r * fade;
      gCol[i * 3 + 1] = base.g * fade;
      gCol[i * 3 + 2] = base.b * fade;
    }

    const galaxyGeo = new THREE.BufferGeometry();
    galaxyGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
    galaxyGeo.setAttribute('color',    new THREE.BufferAttribute(gCol, 3));

    const galaxyMat = new THREE.PointsMaterial({
      size: 2.8,
      map: tex,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 1,
      sizeAttenuation: true,
    });

    const galaxy = new THREE.Points(galaxyGeo, galaxyMat);
    // Tilt like in the reference — leaning to the right
    galaxy.rotation.z = -Math.PI / 5.5;
    galaxy.position.set(120, 0, 0);
    scene.add(galaxy);

    // ── Background stars ──────────────────────────────────────
    const STAR_COUNT = 700;
    const sPos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = 900 + Math.random() * 900;
      sPos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      sPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      sPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 1.6, map: tex, color: '#99b8dd',
      transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // ── State ─────────────────────────────────────────────────
    let mouseX = 0, mouseY = 0;
    let scrollY = 0;
    let lerpRotX = 0, lerpRotY = 0;

    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => { scrollY = window.scrollY; };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouse);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    // ── Animation loop ────────────────────────────────────────
    const startTime = performance.now();
    let raf = 0;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = (performance.now() - startTime) / 1000;

      // Auto-rotate galaxy slowly
      galaxy.rotation.y = t * 0.09;
      galaxy.rotation.x = Math.sin(t * 0.04) * 0.18;

      // Scroll: rotate scene and drift galaxy up
      const scrollRot = scrollY * 0.0008;
      galaxy.position.y = -scrollY * 0.07;

      // Mouse parallax — smoothly lerp toward target
      lerpRotX += (mouseY * 0.25 - lerpRotX) * 0.04;
      lerpRotY += (mouseX * 0.25 - lerpRotY) * 0.04;

      scene.rotation.x = lerpRotX;
      scene.rotation.y = lerpRotY + scrollRot;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      tex.dispose();
      galaxyGeo.dispose();
      galaxyMat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    />
  );
}
