// Sphère de respiration. Inspire→gonfle, expire→dégonfle. Couleurs de la palette.
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function startRefuge(canvas, onPhase) {
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100); cam.position.z = 5;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const resize = () => { const s = canvas.clientWidth; renderer.setSize(s, s, false); cam.aspect = 1; cam.updateProjectionMatrix(); };
  const geo = new THREE.IcosahedronGeometry(1, 6);
  const mat = new THREE.MeshStandardMaterial({ color: 0xE69B5F, roughness: 0.35, metalness: 0.0, transparent: true, opacity: 0.92 });
  const orb = new THREE.Mesh(geo, mat); scene.add(orb);
  scene.add(new THREE.AmbientLight(0xffffff, 0.7));
  const key = new THREE.PointLight(0xffffff, 30); key.position.set(3, 3, 4); scene.add(key);
  resize(); window.addEventListener('resize', resize);

  // Cycle de respiration : 4s inspire, 1s pause, 6s expire (≈ cohérence cardiaque calme)
  const IN = 4000, HOLD = 1000, OUT = 6000, CYCLE = IN + HOLD + OUT;
  let raf, start = null, running = true;
  function ease(t) { return 0.5 - 0.5 * Math.cos(Math.PI * t); }
  function frame(now) {
    if (!running) return;
    if (start === null) start = now;
    const t = (now - start) % CYCLE;
    let scale, phase;
    if (t < IN) { scale = 0.8 + 0.5 * ease(t / IN); phase = 'Inspire'; }
    else if (t < IN + HOLD) { scale = 1.3; phase = 'Retiens'; }
    else { scale = 1.3 - 0.5 * ease((t - IN - HOLD) / OUT); phase = 'Expire'; }
    orb.scale.setScalar(scale); orb.rotation.y += 0.0015;
    if (onPhase) onPhase(phase);
    renderer.render(scene, cam); raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return { stop() { running = false; cancelAnimationFrame(raf); window.removeEventListener('resize', resize); } };
}
