import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, Icosahedron, Octahedron, Torus, TorusKnot, Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

interface SkillAnimationProps {
  type: "communication" | "teamwork" | "adaptability" | "leadership" | "problem";
}

function HolographicMaterial({ color, opacity = 0.6 }: { color: string, opacity?: number }) {
  return (
    <meshPhysicalMaterial 
      color={color}
      emissive={color}
      emissiveIntensity={0.5}
      transparent
      opacity={opacity}
      wireframe
      side={THREE.DoubleSide}
    />
  );
}

function SolidNeonMaterial({ color }: { color: string }) {
  return (
    <meshStandardMaterial 
      color={color}
      emissive={color}
      emissiveIntensity={0.2}
      roughness={0.2}
      metalness={0.8}
    />
  );
}

// Communication: Satellite / Signal Nodes
function CommunicationHologram() {
  const coreRef = useRef<THREE.Group>(null);
  const orbitRef1 = useRef<THREE.Group>(null);
  const orbitRef2 = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.5;
      coreRef.current.position.y = Math.sin(t * 2) * 0.1;
    }
    if (orbitRef1.current && orbitRef2.current) {
      orbitRef1.current.rotation.y = t;
      orbitRef1.current.rotation.z = Math.sin(t * 0.5) * 0.5;
      orbitRef2.current.rotation.y = -t * 0.8;
      orbitRef2.current.rotation.x = Math.cos(t * 0.5) * 0.5;
    }
  });

  return (
    <group>
      <group ref={coreRef}>
        <Sphere args={[0.3, 32, 32]}>
          <HolographicMaterial color="#00ff88" opacity={0.8} />
        </Sphere>
        <Sphere args={[0.15, 16, 16]}>
          <SolidNeonMaterial color="#ffffff" />
        </Sphere>
      </group>
      
      <group ref={orbitRef1}>
        <Torus args={[0.6, 0.01, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
          <HolographicMaterial color="#00ffff" opacity={0.3} />
        </Torus>
        <Sphere args={[0.05, 16, 16]} position={[0.6, 0, 0]}>
          <SolidNeonMaterial color="#00ffff" />
        </Sphere>
      </group>

      <group ref={orbitRef2}>
        <Torus args={[0.8, 0.01, 16, 64]} rotation={[Math.PI / 3, 0, 0]}>
          <HolographicMaterial color="#ff00ff" opacity={0.3} />
        </Torus>
        <Sphere args={[0.05, 16, 16]} position={[-0.8, 0, 0]}>
          <SolidNeonMaterial color="#ff00ff" />
        </Sphere>
      </group>
    </group>
  );
}

// Teamwork: Connected Network Nodes
function TeamworkNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    return [
      [-0.4, 0.4, 0],
      [0.4, 0.4, 0.2],
      [0, -0.4, 0.3],
      [-0.3, -0.2, -0.4],
      [0.4, -0.2, -0.3],
    ].map(pos => new THREE.Vector3(...pos));
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.2;
      groupRef.current.children.forEach((child, i) => {
        if (child.type === 'Mesh') {
           child.position.y += Math.sin(t * 2 + i) * 0.002;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((pos, i) => (
        <group key={i} position={pos}>
          <Octahedron args={[0.1, 0]}>
            <SolidNeonMaterial color={i % 2 === 0 ? "#00ffff" : "#00ff88"} />
          </Octahedron>
          <Octahedron args={[0.15, 0]}>
            <HolographicMaterial color={i % 2 === 0 ? "#00ffff" : "#00ff88"} opacity={0.4} />
          </Octahedron>
        </group>
      ))}
      {/* Connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nodes.length * 2}
            array={new Float32Array([
              ...nodes[0].toArray(), ...nodes[1].toArray(),
              ...nodes[1].toArray(), ...nodes[2].toArray(),
              ...nodes[2].toArray(), ...nodes[3].toArray(),
              ...nodes[3].toArray(), ...nodes[4].toArray(),
              ...nodes[4].toArray(), ...nodes[0].toArray(),
              ...nodes[0].toArray(), ...nodes[2].toArray(),
            ])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#ff00ff" transparent opacity={0.3} />
      </lineSegments>
    </group>
  );
}

// Adaptability: Morphing Object
function AdaptabilityMorph() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current && innerRef.current) {
      outerRef.current.rotation.x = t * 0.5;
      outerRef.current.rotation.y = t * 0.3;
      
      innerRef.current.rotation.x = -t * 0.4;
      innerRef.current.rotation.y = -t * 0.6;

      const scale = 1 + Math.sin(t * 2) * 0.2;
      outerRef.current.scale.setScalar(scale);
      innerRef.current.scale.setScalar(1 / scale);
    }
  });

  return (
    <group>
      <TorusKnot ref={outerRef} args={[0.4, 0.05, 100, 16]}>
        <HolographicMaterial color="#ff00ff" />
      </TorusKnot>
      <Icosahedron ref={innerRef} args={[0.3, 0]}>
        <SolidNeonMaterial color="#00ffff" />
      </Icosahedron>
    </group>
  );
}

// Leadership: Command Core
function LeadershipCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t) * 0.1;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.5;
      ringsRef.current.rotation.z = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Pillar */}
      <Octahedron args={[0.3, 0]} position={[0, 0.2, 0]}>
        <SolidNeonMaterial color="#ff00ff" />
      </Octahedron>
      <Octahedron args={[0.3, 0]} position={[0, -0.2, 0]} rotation={[Math.PI, 0, 0]}>
        <HolographicMaterial color="#ff00ff" opacity={0.6} />
      </Octahedron>
      
      {/* Orbiting Command Rings */}
      <group ref={ringsRef}>
        {[0, 1, 2].map((i) => (
          <Torus key={i} args={[0.6 + i * 0.15, 0.01, 16, 64]} rotation={[Math.PI / 2, 0, (Math.PI * 2 / 3) * i]}>
            <HolographicMaterial color={i === 1 ? "#00ff88" : "#00ffff"} opacity={0.5} />
          </Torus>
        ))}
      </group>
    </group>
  );
}

// Problem Solving: AI Core / Neural Processor
function ProblemSolvingCore() {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlesCount = 50; // Optimized count
  const positions = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.2;
      groupRef.current.rotation.x = t * 0.1;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = -t * 0.1;
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        <Icosahedron args={[0.4, 0]}>
          <HolographicMaterial color="#00ff88" opacity={0.3} />
        </Icosahedron>
        <Octahedron args={[0.2, 0]}>
          <SolidNeonMaterial color="#ffffff" />
        </Octahedron>
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#00ffff" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

export default function SoftSkillAnimation({ type }: SkillAnimationProps) {
  const renderAnimation = () => {
    switch (type) {
      case "communication":
        return <CommunicationHologram />;
      case "teamwork":
        return <TeamworkNetwork />;
      case "adaptability":
        return <AdaptabilityMorph />;
      case "leadership":
        return <LeadershipCore />;
      case "problem":
        return <ProblemSolvingCore />;
      default:
        return null;
    }
  };

  return (
    <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }} style={{ height: "100%", minHeight: "250px" }} dpr={[1, 1.5]} performance={{ min: 0.5 }}>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#00ffff" />
      <pointLight position={[-5, -5, 5]} intensity={1.5} color="#ff00ff" />
      <pointLight position={[0, -5, 0]} intensity={1} color="#00ff88" />
      
      {renderAnimation()}
      
      <OrbitControls 
        autoRotate 
        autoRotateSpeed={1.5} 
        enableZoom={false} 
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI - Math.PI / 4}
      />
    </Canvas>
  );
}