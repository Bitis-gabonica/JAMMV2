import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
export function mountTasbih(canvas, target) {
  const scene=new THREE.Scene(); const cam=new THREE.PerspectiveCamera(45,1,0.1,100); cam.position.z=5;
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  const resize=()=>{const s=canvas.clientWidth; renderer.setSize(s,s,false);};
  scene.add(new THREE.AmbientLight(0xffffff,0.85)); const k=new THREE.PointLight(0xffffff,20); k.position.set(2,3,4); scene.add(k);
  const beads=[]; const R=1.8;
  for(let i=0;i<target;i++){ const a=(i/target)*Math.PI*2 - Math.PI/2;
    const m=new THREE.Mesh(new THREE.SphereGeometry(0.12,24,24), new THREE.MeshStandardMaterial({color:0xCFC3B6, roughness:0.5}));
    m.position.set(Math.cos(a)*R, Math.sin(a)*R, 0); beads.push(m); scene.add(m); }
  resize(); window.addEventListener('resize',resize);
  let cbs=[]; canvas.addEventListener('click',()=>cbs.forEach(c=>c()));
  (function loop(){ scene.rotation.z+=0.0008; renderer.render(scene,cam); requestAnimationFrame(loop); })();
  return { setCount(n){ beads.forEach((b,i)=> b.material.color.setHex(i<n?0xE69B5F:0xCFC3B6)); }, onTap(cb){ cbs.push(cb); } };
}
