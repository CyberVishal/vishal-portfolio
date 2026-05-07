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
  const trajectoryParticlesRef = useRef<THREE.Points>(null);
  
  // Use high-quality realistic earth and moon textures
  const [colorMap, bumpMap, specularMap, cloudsMap, emissiveMap, moonMap] = useTexture([
    "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg",
    "https://unpkg.com/three-globe/example/img/earth-topology.png",
    "https://unpkg.com/three-globe/example/img/earth-water.png",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png",
    "https://unpkg.com/three-globe/example/img/earth-night.jpg",
    "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg"
  ]);

  const smoothedScroll = useRef(0);
  const { viewport } = useThree();
  
  const isMobile = viewport.width < 4;
  // Adjusted for cinematic fit without clipping
  const baseScale = isMobile ? 1.8 : 3.0; 
  // Center it more so it doesn't get cut off at bottom
  const basePosition = isMobile ? new THREE.Vector3(0, -1.0, -2) : new THREE.Vector3(0, -1.0, -3);

  useEffect(() => {
    // Initial scroll setup
    smoothedScroll.current = window.scrollY;
  }, []);

  useFrame((state, delta) => {
    if (!mainGroupRef.current) return;

    // Smooth scroll interpolation to remove jank/judder
    smoothedScroll.current = THREE.MathUtils.lerp(smoothedScroll.current, window.scrollY, 0.1);
    
    const maxScroll = window.innerHeight * 1.5; // Allow transition into next section
    const scrollProgress = smoothedScroll.current / maxScroll;
    
    // Zoom in slightly and push down slightly as user scrolls down
    // This keeps it in frame but pushes it to background
    const targetZ = scrollProgress * 1.5; 
    const targetY = scrollProgress * 1.5;

    // Independent rotations (faster and smoother)
    if (earthRotationRef.current) {
      earthRotationRef.current.rotation.y += 0.05 * delta;
    }
    
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.065 * delta;
    }

    if (moonOrbitRef.current) {
      moonOrbitRef.current.rotation.y += 0.15 * delta; // Much Faster orbit for dynamic feel
    }
    
    if (moonMeshRef.current) {
      moonMeshRef.current.rotation.y += 0.15 * delta; // Moon self-rotation (tidally locked)
    }

    if (trajectoryParticlesRef.current) {
      trajectoryParticlesRef.current.rotation.z -= 0.1 * delta; // Particles flowing around orbit
    }

    // Smooth Mouse parallax (highly responsive, low inertia)
    const mouseX = (state.pointer.x * Math.PI) / 10;
    const mouseY = (state.pointer.y * Math.PI) / 10;

    // Easing interpolations for super smooth, responsive movement
    mainGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      mainGroupRef.current.rotation.y,
      mouseX * 0.1,
      0.08 
    );
    mainGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      mainGroupRef.current.rotation.x,
      0.15 - mouseY * 0.1, // Base tilt + mouse
      0.08
    );

    // Smoothly interpolate position (zoom & base position)
    mainGroupRef.current.position.x = THREE.MathUtils.lerp(
      mainGroupRef.current.position.x, 
      basePosition.x + mouseX * 0.2, 
      0.08
    );
    mainGroupRef.current.position.y = THREE.MathUtils.lerp(
      mainGroupRef.current.position.y, 
      basePosition.y + targetY + mouseY * 0.2, 
      0.08
    );
    mainGroupRef.current.position.z = THREE.MathUtils.lerp(
      mainGroupRef.current.position.z, 
      basePosition.z + targetZ, 
      0.08
    );
  });

  // Generate orbit particles
  const particleCount = 150;
  const orbitRadius = isMobile ? 1.7 : 2.4;
  const particlePositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2;
    // slightly randomize radius around the orbit
    const radius = orbitRadius + (Math.random() - 0.5) * 0.03;
    particlePositions[i * 3] = Math.cos(angle) * radius;
    particlePositions[i * 3 + 1] = Math.sin(angle) * radius;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 0.05;
  }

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
            opacity={0.15} 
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
            emissiveIntensity={0.8}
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
      {/* Tilt the orbit towards the camera so it extends lower and is fully visible */}
      <group rotation={[0.4, 0, 0.1]}>
        {/* Glowing Orbital Trajectory Line */}
        <mesh rotation={[Math.PI / 2, 0, 0]} renderOrder={998}>
          <ringGeometry args={[orbitRadius - 0.01, orbitRadius + 0.01, 128]} />
          <meshBasicMaterial 
            color="#4ca6ff" 
            transparent 
            opacity={0.4} 
            side={THREE.DoubleSide} 
            blending={THREE.AdditiveBlending}
            depthTest={false}
          />
        </mesh>
        
        {/* Orbit Particles */}
        <points rotation={[Math.PI / 2, 0, 0]} ref={trajectoryParticlesRef} renderOrder={999}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particlePositions.length / 3}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial 
            size={0.03} 
            color="#00ffff" 
            transparent 
            opacity={0.8} 
            blending={THREE.AdditiveBlending} 
            depthTest={false}
            depthWrite={false} 
          />
        </points>

        {/* Moon Orbit Group */}
        <group ref={moonOrbitRef}>
          {/* Moon Mesh positioned at the cinematic distance */}
          <mesh ref={moonMeshRef} position={[orbitRadius, 0, 0]} renderOrder={1000}>
            <sphereGeometry args={[0.25, 64, 64]} />
            <meshPhongMaterial
              map={moonMap}
              bumpMap={moonMap} // Using color map as bump map for craters
              bumpScale={0.05}
              shininess={30}
              specular={new THREE.Color("#ffffff")}
              emissive={new THREE.Color("#001133")}
              emissiveIntensity={0.2}
              depthTest={false}
            />
          </mesh>
          
          {/* Stronger glowing atmosphere/reflection around the moon */}
          <mesh position={[orbitRadius, 0, 0]} renderOrder={997}>
             <sphereGeometry args={[0.28, 32, 32]} />
             <meshBasicMaterial color="#aaddff" transparent opacity={0.25} blending={THREE.AdditiveBlending} depthTest={false} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
