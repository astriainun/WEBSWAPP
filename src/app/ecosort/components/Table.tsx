/// <reference types="@react-three/fiber" />
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

export default function Table() {
  return (
    <group>
      {/* Background decoration */}
      <mesh position={[0, -0.5, -5]}>
        <boxGeometry args={[15, 5, 0.5]} />
        <meshStandardMaterial color="#fcd34d" />
      </mesh>
      
      {/* Table top */}
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <cylinderGeometry args={[3, 3, 0.2, 32]} />
        <meshStandardMaterial color="#F6D6AD" />
      </mesh>
      
      {/* Table leg */}
      <mesh receiveShadow position={[0, -2, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 3, 16]} />
        <meshStandardMaterial color="#F6D6AD" />
      </mesh>
    </group>
  );
}
