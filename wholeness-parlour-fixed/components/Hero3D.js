import { useEffect, useRef } from 'react'
export default function Hero3D(){
  const mount = useRef(null);
  useEffect(()=>{
    if(typeof window === 'undefined') return;
    const THREE = require('three');
    const container = mount.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth/container.clientHeight, 0.1, 1000);
    camera.position.z = 3;
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    const geometry = new THREE.IcosahedronGeometry(1.2,2);
    const material = new THREE.MeshStandardMaterial({color:0x8B4513, roughness:0.4, metalness:0.6, emissive:0x332211});
    const mesh = new THREE.Mesh(geometry, material); scene.add(mesh);
    scene.add(new THREE.AmbientLight(0xffffff,0.5)); const light=new THREE.PointLight(0xffffff,1); light.position.set(3,3,3); scene.add(light);
    let mouseX=0, mouseY=0, halfX=window.innerWidth/2, halfY=window.innerHeight/2;
    const onMove = e=>{ mouseX=(e.clientX-halfX); mouseY=(e.clientY-halfY); };
    document.addEventListener('mousemove', onMove);
    function animate(){ requestAnimationFrame(animate); const tx=mouseX*0.001, ty=mouseY*0.001; mesh.rotation.y += 0.05*(tx-mesh.rotation.y); mesh.rotation.x += 0.05*(ty-mesh.rotation.x); renderer.render(scene,camera); } animate();
    const onResize = ()=>{ renderer.setSize(container.clientWidth, container.clientHeight); camera.aspect = container.clientWidth/container.clientHeight; camera.updateProjectionMatrix(); };
    window.addEventListener('resize', onResize);
    return ()=>{ document.removeEventListener('mousemove', onMove); window.removeEventListener('resize', onResize); if(container && renderer && renderer.domElement) container.removeChild(renderer.domElement); }
  },[]);
  return <div ref={mount} style={{width:'100%',height:360,borderRadius:16,overflow:'hidden'}} />
}
