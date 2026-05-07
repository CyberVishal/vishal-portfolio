import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export function CyberpunkEarth() {
  const mainGroupRef = useRef<THREE.Group>(null);
  const earthRotationRef = useRef<THREE.Group>(null);
  const moonOrbitRef = useRef<THREE.Group>(null);
  const moonMeshRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  
  // Use high-quality realistic earth and moon textures
  const [colorMap, bumpMap, specularMap, cloudsMap, emissiveMap, moonMap] = useTexture([
    "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg",
    "https://unpkg.com/three-globe/example/img/earth-topology.png",
    "https://unpkg.com/three-globe/example/img/earth-water.png",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png",
    "https://unpkg.com/three-globe/example/img/earth-night.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg"
  ]);

  const currentScroll = useRef(0);
  const targetZ = useRef(0); // Z position for zoom
  const targetY = useRef(0); // Y position 
  const { viewport } = useThree();
  
  const isMobile = viewport.width < 4;
  // Make Earth significantly bigger
  const baseScale = isMobile ? 2.5 : 4.2; 
  // Position lower so it supports the hero text and looks massive
  const basePosition = isMobile ? new THREE.Vector3(0, -2.0, -2) : new THREE.Vector3(0, -1.8, -3);

  useEffect(() => {
    // Initial scroll setup
    currentScroll.current = window.scrollY;
  }, []);

  useFrame((state, delta) => {
    if (!mainGroupRef.current) return;

    // Smooth scroll calculations for cinematic zoom
    const scrollY = window.scrollY;
    const maxScroll = window.innerHeight;
    const scrollProgress = Math.min(scrollY / maxScroll, 1);
    
    // Zoom in and move up as user scrolls down
    targetZ.current = scrollProgress * 6.5; // Massive cinematic zoom
    targetY.current = scrollProgress * 1.2;

    // Independent rotations (faster and smoother)
    if (earthRotationRef.current) {
      earthRotationRef.current.rotation.y += 0.06 * delta;
    }
    
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.075 * delta;
    }

    if (moonOrbitRef.current) {
      moonOrbitRef.current.rotation.y += 0.04 * delta; // Faster orbit
    }
    
    if (moonMeshRef.current) {
      moonMeshRef.current.rotation.y += 0.04 * delta; // Moon self-rotation (tidally locked)
    }

    // Smooth Mouse parallax (adds inertia and weight)
    const mouseX = (state.pointer.x * Math.PI) / 8;
    const mouseY = (state.pointer.y * Math.PI) / 8;

    // Easing interpolations for super smooth, Apple-like movement
    mainGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      mainGroupRef.current.rotation.y,
      mouseX * 0.15,
      0.03 // Low lerp for high inertia
    );
    mainGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      mainGroupRef.current.rotation.x,
      0.2 - mouseY * 0.15, // Base tilt + mouse
      0.03
    );

    // Smoothly interpolate position (zoom & base position)
    mainGroupRef.current.position.x = THREE.MathUtils.lerp(
      mainGroupRef.current.position.x, 
      basePosition.x + mouseX * 0.3, 
      0.04
    );
    mainGroupRef.current.position.y = THREE.MathUtils.lerp(
      mainGroupRef.current.position.y, 
      basePosition.y + targetY.current + mouseY * 0.3, 
      0.04
    );
    mainGroupRef.current.position.z = THREE.MathUtils.lerp(
      mainGroupRef.current.position.z, 
      basePosition.z + targetZ.current, 
      0.04
    );
  });

  return (
    <group ref={mainGroupRef} scale={[baseScale, baseScale, baseScale]}>
      {/* Earth Group */}
      <group ref={earthRotationRef}>
        {/* Atmosphere / Outer Glow */}
        <mesh>
          <sphereGeometry args={[1.06, 64, 64]} />
          <meshPhongMaterial 
            color="#4ca6ff" 
            transparent 
            opacity={0.2} 
            blending={THREE.AdditiveBlending} 
            side={THREE.BackSide} 
            depthWrite={false} 
          />
        </mesh>
        
        {/* Inner Rim Light */}
        <mesh>
          <sphereGeometry args={[1.025, 64, 64]} />
          <meshPhongMaterial 
            color="#00ffff" 
            transparent 
            opacity={0.25} 
            blending={THREE.AdditiveBlending} 
            side={THREE.BackSide} 
            depthWrite={false} 
          />
        </mesh>

        {/* Main Earth Sphere */}
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhongMaterial
            map={colorMap}
            bumpMap={bumpMap}
            bumpScale={0.015}
            specularMap={specularMap}
            specular={new THREE.Color("grey")}
            shininess={35}
            emissiveMap={emissiveMap}
            emissive={new THREE.Color("#ffddaa")} // Warm city lights
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Cloud Layer */}
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[1.015, 64, 64]} />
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

      {/* Orbital Mechanics & Moon */}
      {/* Tilt the orbit slightly for realism */}
      <group rotation={[0.15, 0, 0.15]}>
        {/* Glowing Orbital Trajectory Line */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.28, 3.32, 128]} />
          <meshBasicMaterial 
            color="#4ca6ff" 
            transparent 
            opacity={0.15} 
            side={THREE.DoubleSide} 
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Moon Orbit Group */}
        <group ref={moonOrbitRef}>
          {/* Moon Mesh positioned at a cinematic distance */}
          <mesh ref={moonMeshRef} position={[3.3, 0, 0]}>
            <sphereGeometry args={[0.35, 64, 64]} />
            <meshPhongMaterial
              map={moonMap}
              bumpMap={moonMap} // Using color map as bump map for craters
              bumpScale={0.02}
              shininess={15}
              specular={new THREE.Color("#aaaaaa")}
            />
          </mesh>
          
          {/* Tiny glowing atmosphere/reflection around the moon */}
          <mesh position={[3.3, 0, 0]}>
             <sphereGeometry args={[0.38, 32, 32]} />
             <meshBasicMaterial color="#ffffff" transparent opacity={0.08} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
