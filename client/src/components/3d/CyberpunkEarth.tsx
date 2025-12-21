import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export function CyberpunkEarth() {
  const earthRef = useRef<THREE.Group>(null);
  const { scene } = useThree();

  useEffect(() => {
    if (!earthRef.current) return;

    // Create Earth sphere with procedural texture
    const geometry = new THREE.IcosahedronGeometry(1.2, 32);
    
    // Create canvas texture for Earth
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background (space)
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Create continents with cyberpunk colors
    ctx.fillStyle = "#00ff88";
    // Simple landmass simulation
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      ctx.beginPath();
      ctx.ellipse(x, y, Math.random() * 200 + 100, Math.random() * 150 + 50, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Add neon grid overlay
    ctx.strokeStyle = "#00ffff";
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3;
    for (let i = 0; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo((i * canvas.width) / 10, 0);
      ctx.lineTo((i * canvas.width) / 10, canvas.height);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(0, (i * canvas.height) / 10);
      ctx.lineTo(canvas.width, (i * canvas.height) / 10);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.MeshPhongMaterial({
      map: texture,
      emissive: 0x00ff88,
      emissiveIntensity: 0.3,
    });

    const earth = new THREE.Mesh(geometry, material);
    earthRef.current.add(earth);

    // Add wireframe overlay
    const wireframeGeometry = new THREE.IcosahedronGeometry(1.25, 32);
    const wireframeMaterial = new THREE.LineBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.4,
    });
    const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
    earthRef.current.add(wireframe);

    // Add glow effect using multiple spheres
    const glowGeometry = new THREE.IcosahedronGeometry(1.3, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xff00ff,
      transparent: true,
      opacity: 0.1,
      wireframe: false,
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    earthRef.current.add(glow);
  }, []);

  useFrame(() => {
    if (earthRef.current) {
      earthRef.current.rotation.y += 0.0003;
      earthRef.current.rotation.x += 0.00008;
      
      // Pulsing effect
      const scale = 1 + Math.sin(Date.now() * 0.001) * 0.05;
      earthRef.current.scale.set(scale, scale, scale);
    }
  });

  return <group ref={earthRef} />;
}
