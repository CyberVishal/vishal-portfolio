import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { memo } from "react";

const SpaceBackground = memo(function SpaceBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#050510]">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]}>
        <Stars radius={100} depth={50} count={6000} factor={4} saturation={0} fade speed={1.5} />
        {/* Very subtle ambient light for potential future background objects */}
        <ambientLight intensity={0.1} />
      </Canvas>
      {/* Cinematic Vignette/Fog effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-background/50 to-background/90" />
    </div>
  );
});

export default SpaceBackground;