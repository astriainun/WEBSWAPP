import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

const Bin = ({ position, color, label }: { position: [number, number, number], color: string, label: string }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      // Uniform bounce so it doesn't stretch weirdly
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3 + position[0]) * 0.03;
      groupRef.current.scale.set(scale, scale, scale);
      // Slight wobble
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.05;
    }
  });

  return (
    <group position={position} ref={groupRef}>
      {/* Outer shell (open ended) */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.7, 1.5, 32, 1, true]} />
        <meshStandardMaterial color={color} roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      
      {/* Inner darkness / bottom */}
      <mesh position={[0, -0.74, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.7, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>
      
      {/* Top Rim */}
      <mesh position={[0, 0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.08, 16, 32]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      
      {/* Bin Label - Cute Font */}
      <Text
        position={[0, 0, 0.78]}
        fontSize={0.3}
        font="https://fonts.gstatic.com/s/fredokaone/v8/k3kUo8kEI-tA1RRcTZGmTlHGCac.woff"
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#000000"
      >
        {label}
      </Text>

      {/* Cute face optional */}
      <group position={[0, -0.25, 0.74]}>
        {/* Left eye */}
        <mesh position={[-0.2, 0, 0]}>
          <circleGeometry args={[0.06, 16]} />
          <meshBasicMaterial color="#000" />
        </mesh>
        {/* Right eye */}
        <mesh position={[0.2, 0, 0]}>
          <circleGeometry args={[0.06, 16]} />
          <meshBasicMaterial color="#000" />
        </mesh>
        {/* Smile */}
        <mesh position={[0, -0.1, 0.01]} rotation={[0, 0, Math.PI]}>
          <ringGeometry args={[0.08, 0.12, 16, 1, 0, Math.PI]} />
          <meshBasicMaterial color="#000" />
        </mesh>
      </group>
    </group>
  );
};

export default function Bins() {
  return (
    <group position={[0, 0.35, 2]}>
      <Bin position={[-2.2, 0, 0]} color="#16a34a" label="Organik" />
      <Bin position={[0, 0, 0]} color="#eab308" label="Anorganik" />
      <Bin position={[2.2, 0, 0]} color="#ef4444" label="B3" />
    </group>
  );
}
