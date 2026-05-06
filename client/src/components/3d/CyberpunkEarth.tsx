import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";

export function CyberpunkEarth() {
  const earthGroupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  
  // Use high-quality dark earth textures for a cyberpunk look
  const [colorMap, bumpMap, specularMap, cloudsMap] = useTexture([
    "https://unpkg.com/three-globe/example/img/earth-dark.jpg",
    "https://unpkg.com/three-globe/example/img/earth-topology.png",
    "https://unpkg.com/three-globe/example/img/earth-water.png",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png"
  ]);

  const targetRotation = useRef({ x: 0, y: 0 });
  const targetPosition = useRef({ z: 0 });
  const currentScroll = useRef(0);
  const { viewport } = useThree();
  
  const isMobile = viewport.width < 4;
  // Center Earth for centered text layout
  const basePosition = isMobile ? new THREE.Vector3(0, -1, 0) : new THREE.Vector3(0, 0, 0);

  useEffect(() => {
    // Initial scroll setup
    currentScroll.current = window.scrollY;
  }, []);

  useFrame((state, delta) => {
    if (!earthGroupRef.current) return;

    // Scroll calculations
    const scrollY = window.scrollY;
    const scrollDelta = scrollY - currentScroll.current;
    currentScroll.current = scrollY;
    
    const isScrollingDown = scrollDelta > 0;
    const isScrollingUp = scrollDelta < 0;

    // Base rotation
    let rotSpeed = 0.05;
    
    if (isScrollingDown) {
      rotSpeed = 0.02; // Slower cinematic
      targetPosition.current.z = 1.5; // Zoom IN
      targetRotation.current.x += 0.01;
    } else if (isScrollingUp) {
      rotSpeed = 0.1; // Faster
      targetPosition.current.z = -0.5; // Zoom OUT
      targetRotation.current.x -= 0.01;
    } else {
      // Slowly return to base zoom if not scrolling
      targetPosition.current.z = THREE.MathUtils.lerp(targetPosition.current.z, 0, 0.02);
    }

    targetRotation.current.y += rotSpeed * delta;

    // Mouse parallax
    const mouseX = (state.pointer.x * Math.PI) / 6;
    const mouseY = (state.pointer.y * Math.PI) / 6;

    // Smoothly interpolate rotations
    earthGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      earthGroupRef.current.rotation.y,
      targetRotation.current.y + mouseX * 0.15,
      0.05
    );
    earthGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      earthGroupRef.current.rotation.x,
      targetRotation.current.x - mouseY * 0.15,
      0.05
    );

    // Smoothly interpolate position (zoom & base position)
    earthGroupRef.current.position.x = THREE.MathUtils.lerp(earthGroupRef.current.position.x, basePosition.x + mouseX * 0.5, 0.05);
    earthGroupRef.current.position.y = THREE.MathUtils.lerp(earthGroupRef.current.position.y, basePosition.y + mouseY * 0.5, 0.05);
    earthGroupRef.current.position.z = THREE.MathUtils.lerp(earthGroupRef.current.position.z, basePosition.z + targetPosition.current.z, 0.05);

    // Animate clouds independently
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.03 * delta;
    }
  });

  return (
    <group ref={earthGroupRef}>
      {/* Background Stars */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Atmosphere / Outer Glow */}
      <mesh>
        <sphereGeometry args={[1.35, 64, 64]} />
        <meshPhongMaterial color="#00ffff" transparent opacity={0.1} blending={THREE.AdditiveBlending} side={THREE.BackSide} depthWrite={false} />
      </mesh>
      
      {/* Inner Rim Light */}
      <mesh>
        <sphereGeometry args={[1.25, 64, 64]} />
        <meshPhongMaterial color="#ff00ff" transparent opacity={0.15} blending={THREE.AdditiveBlending} side={THREE.BackSide} depthWrite={false} />
      </mesh>

      {/* Main Earth Sphere */}
      <mesh>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshPhongMaterial
          map={colorMap}
          bumpMap={bumpMap}
          bumpScale={0.03}
          specularMap={specularMap}
          specular={new THREE.Color("#ff00ff")} // Cyberpunk pink specular
          emissive={new THREE.Color("#00ffff")} // Neon cyan emissive tint
          emissiveMap={colorMap}
          emissiveIntensity={0.8}
          shininess={60}
        />
      </mesh>

      {/* Cloud Layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.22, 64, 64]} />
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
