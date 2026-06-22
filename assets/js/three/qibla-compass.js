import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
export function mountQibla(canvas) {
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(50,1,0.1,100); cam.position.set(0,2.6,2.6); cam.lookAt(0,0,0);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  const resize=()=>{const s=canvas.clientWidth; renderer.setSize(s,s,false);};
  scene.add(new THREE.AmbientLight(0xffffff,0.9));
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,0.06,64), new THREE.MeshStandardMaterial({color:0xF3D5B5}));
  scene.add(disk);
  const needle = new THREE.Group();
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.12,0.6,16), new THREE.MeshStandardMaterial({color:0xE69B5F})); arrow.rotation.x=Math.PI/2; arrow.position.z=-0.5;
  const kaaba = new THREE.Mesh(new THREE.BoxGeometry(0.3,0.3,0.3), new THREE.MeshStandardMaterial({color:0x4A3728})); kaaba.position.set(0,0.2,-0.7);
  needle.add(arrow,kaaba); scene.add(needle);
  resize(); window.addEventListener('resize',resize);
  (function loop(){ renderer.render(scene,cam); requestAnimationFrame(loop); })();
  return { setHeading(deg){ needle.rotation.y = -deg*Math.PI/180; } };
}
