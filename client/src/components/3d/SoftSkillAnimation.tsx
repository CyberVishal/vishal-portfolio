import { Canvas } from "@react-three/fiber";
import { OrbitControls, Box } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface SkillAnimationProps {
  type: "communication" | "teamwork" | "adaptability" | "leadership" | "problem";
}

function CommunicationMinion() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (group.current) {
      group.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={group}>
      {/* Head */}
      <Box args={[0.4, 0.4, 0.4]} position={[0, 0.3, 0]}>
        <meshStandardMaterial color="#00ff88" />
      </Box>
      {/* Body */}
      <Box args={[0.3, 0.5, 0.3]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#00ffff" />
      </Box>
      {/* Legs */}
      <Box args={[0.15, 0.3, 0.15]} position={[-0.1, -0.5, 0]}>
        <meshStandardMaterial color="#00ff88" />
      </Box>
      <Box args={[0.15, 0.3, 0.15]} position={[0.1, -0.5, 0]}>
        <meshStandardMaterial color="#00ff88" />
      </Box>
    </group>
  );
}

function TeamworkBlocks() {
  const ref1 = useRef<THREE.Group>(null);
  const ref2 = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref1.current) {
      ref1.current.position.x = Math.sin(state.clock.elapsedTime * 2) * 0.5;
    }
    if (ref2.current) {
      ref2.current.position.x = Math.sin(state.clock.elapsedTime * 2 + Math.PI) * 0.5;
    }
  });

  return (
    <group>
      <group ref={ref1}>
        <Box args={[0.4, 0.4, 0.4]} position={[-0.5, 0.2, 0]}>
          <meshStandardMaterial color="#ff00ff" />
        </Box>
      </group>
      <group ref={ref2}>
        <Box args={[0.4, 0.4, 0.4]} position={[0.5, 0.2, 0]}>
          <meshStandardMaterial color="#00ffff" />
        </Box>
      </group>
      <Box args={[0.4, 0.4, 0.4]} position={[0, -0.2, 0]}>
        <meshStandardMaterial color="#00ff88" />
      </Box>
    </group>
  );
}

function AdaptabilityBlocks() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
      ref.current.scale.y = 1 + Math.cos(state.clock.elapsedTime * 3) * 0.3;
    }
  });

  return (
    <group ref={ref}>
      <Box args={[0.4, 0.4, 0.4]}>
        <meshStandardMaterial color="#ff00ff" />
      </Box>
    </group>
  );
}

function LeadershipStructure() {
  const topRef = useRef<THREE.Group>(null);
  useFrame(() => {
    if (topRef.current) {
      topRef.current.rotation.y += 0.015;
    }
  });

  return (
    <group ref={topRef}>
      <Box args={[0.4, 0.4, 0.4]} position={[0, 0.6, 0]}>
        <meshStandardMaterial color="#ff00ff" />
      </Box>
      <Box args={[0.3, 0.3, 0.3]} position={[-0.4, 0, 0]}>
        <meshStandardMaterial color="#00ffff" />
      </Box>
      <Box args={[0.3, 0.3, 0.3]} position={[0.4, 0, 0]}>
        <meshStandardMaterial color="#00ffff" />
      </Box>
      <Box args={[0.3, 0.3, 0.3]} position={[-0.2, -0.5, 0]}>
        <meshStandardMaterial color="#00ff88" />
      </Box>
      <Box args={[0.3, 0.3, 0.3]} position={[0.2, -0.5, 0]}>
        <meshStandardMaterial color="#00ff88" />
      </Box>
    </group>
  );
}

function ProblemSolvingPyramid() {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += 0.008;
      ref.current.rotation.y += 0.012;
    }
  });

  return (
    <group ref={ref}>
      <Box args={[0.6, 0.3, 0.6]} position={[0, -0.3, 0]}>
        <meshStandardMaterial color="#00ff88" />
      </Box>
      <Box args={[0.4, 0.3, 0.4]} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#00ffff" />
      </Box>
      <Box args={[0.2, 0.3, 0.2]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color="#ff00ff" />
      </Box>
    </group>
  );
}

export default function SoftSkillAnimation({ type }: SkillAnimationProps) {
  const renderAnimation = () => {
    switch (type) {
      case "communication":
        return <CommunicationMinion />;
      case "teamwork":
        return <TeamworkBlocks />;
      case "adaptability":
        return <AdaptabilityBlocks />;
      case "leadership":
        return <LeadershipStructure />;
      case "problem":
        return <ProblemSolvingPyramid />;
      default:
        return null;
    }
  };

  return (
    <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }} style={{ height: "200px" }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00ffff" />
      <pointLight position={[-5, -5, 5]} intensity={0.8} color="#ff00ff" />
      {renderAnimation()}
      <OrbitControls autoRotate autoRotateSpeed={3} enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
