import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
// Orbe vivant : l'état module la couleur et l'agitation (displacement via bruit simple sur la rotation/scale).
const MOODS = {
  anxieux:{c:0xC98B6B,agit:0.012}, triste:{c:0x8FA6B8,agit:0.004}, colere:{c:0xD06A4F,agit:0.02},
  perdu:{c:0xB9AFA3,agit:0.008}, vide:{c:0xCFC6BC,agit:0.002}, reconnaissant:{c:0xE6B566,agit:0.006},
  serein:{c:0xE69B5F,agit:0.002},
};
export function mountOrb(canvas) {
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(45,1,0.1,100); cam.position.z = 4.2;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  const resize = () => { const s = canvas.clientWidth; renderer.setSize(s,s,false); };
  const mat = new THREE.MeshStandardMaterial({ color: 0xE69B5F, roughness:0.4, transparent:true, opacity:0.9 });
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 5), mat); scene.add(orb);
  scene.add(new THREE.AmbientLight(0xffffff,0.8));
  const k = new THREE.PointLight(0xffffff,25); k.position.set(2,3,4); scene.add(k);
  let agit = 0.003; resize(); window.addEventListener('resize', resize);
  (function loop(){ orb.rotation.y += 0.003 + agit; orb.rotation.x += agit*0.5; renderer.render(scene,cam); requestAnimationFrame(loop); })();
  return { setState(id){ const m = MOODS[id]; if(!m) return; mat.color.setHex(m.c); agit = m.agit; } };
}
