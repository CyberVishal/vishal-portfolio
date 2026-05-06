import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";
import { memo, useRef } from "react";
import * as THREE from "three";

function DynamicSpace() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Deep distant stars */}
      <Stars radius={150} depth={100} count={7000} factor={3} saturation={0} fade speed={1} />
      {/* Mid-layer brighter stars */}
      <Stars radius={100} depth={50} count={3000} factor={5} saturation={0.5} fade speed={2} />
      
      {/* Cosmic dust/particles */}
      <Sparkles count={1500} scale={25} size={1.5} speed={0.2} opacity={0.3} color="#00ffff" />
      <Sparkles count={1500} scale={25} size={1} speed={0.3} opacity={0.2} color="#ff00ff" />
      <Sparkles count={1000} scale={20} size={2} speed={0.1} opacity={0.1} color="#ffffff" />
    </group>
  );
}

const SpaceBackground = memo(function SpaceBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#020205]">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 2]}>
        <DynamicSpace />
        <ambientLight intensity={0.05} />
      </Canvas>
      {/* Cinematic Vignette/Fog effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020205_100%)] opacity-90" />
      {/* Deep space color gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a001a]/30 via-transparent to-[#001122]/40 mix-blend-screen" />
    </div>
  );
});

export default SpaceBackground;