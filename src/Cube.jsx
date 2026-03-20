import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function Cube() {
  const mountRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // 1. Scene & White Background
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#ffffff'); 

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // CLEAR THE OLD CUBE BEFORE STARTING
    if (mountRef.current) {
        mountRef.current.innerHTML = ""; 
        mountRef.current.appendChild(renderer.domElement);
    }

    // 2. Lighting
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(2, 5, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x404040));

    // 3. Navy Blue Material
    const navyMat = new THREE.MeshStandardMaterial({ color: '#000080' });

    // 4. The Box Group
    const entireBox = new THREE.Group();
    
    const body = new THREE.Mesh(new THREE.BoxGeometry(2, 1.8, 2), navyMat);
    entireBox.add(body);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.2, 2.1), navyMat);
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.9, -1); 
    lid.position.set(0, 0.1, 1);
    pivot.add(lid);
    entireBox.add(pivot);
    
    scene.add(entireBox);

    // 5. Eid Mubarak Message (Gold)
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 512; canvas.height = 256;
    ctx.fillStyle = '#FFD700'; 
    ctx.font = 'Bold 70px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Eid Mubarak!', 256, 128);
    const message = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas) }));
    message.scale.set(2.5, 1.2, 1);
    message.position.y = 1;
    message.visible = false;
    entireBox.add(message);

    camera.position.z = 5;
    camera.position.y = 1.5;

    // 6. The 5-Second Timer
    const timer = setTimeout(() => setIsOpen(true), 5000);

    const animate = () => {
      requestAnimationFrame(animate);
      if (!isOpen) {
        entireBox.rotation.y += 0.02;
        entireBox.rotation.x += 0.01;
      } else if (pivot.rotation.x > -Math.PI / 1.5) {
        pivot.rotation.x -= 0.04;
        message.visible = true;
        if(message.position.y < 2.5) message.position.y += 0.02; 
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      clearTimeout(timer);
      renderer.dispose();
    };
  }, [isOpen]);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}

export default Cube;