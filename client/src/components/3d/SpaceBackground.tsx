import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";
import { memo, useRef } from "react";
import * as THREE from "three";

function DynamicSpace() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.01;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.005) * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Deep distant stars - Cinematic density */}
      <Stars radius={200} depth={100} count={6000} factor={4} saturation={0} fade speed={0.5} />
      {/* Mid-layer brighter stars */}
      <Stars radius={100} depth={50} count={2000} factor={6} saturation={0.8} fade speed={1} />
      
      {/* Cosmic dust/particles - Layered for depth */}
      <Sparkles count={800} scale={35} size={2} speed={0.4} opacity={0.4} color="#4ca6ff" />
      <Sparkles count={600} scale={30} size={1.5} speed={0.5} opacity={0.3} color="#ffffff" />
    </group>
  );
}

const SpaceBackground = memo(function SpaceBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#020205]">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]} performance={{ min: 0.5 }}>
        <DynamicSpace />
        <ambientLight intensity={0.05} />
      </Canvas>
      {/* Cinematic Vignette/Fog effect - Optimized with CSS instead of 3D fog */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020205_100%)] opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a001a]/30 via-transparent to-[#001122]/40 mix-blend-screen" />
    </div>
  );
});

export default SpaceBackground;