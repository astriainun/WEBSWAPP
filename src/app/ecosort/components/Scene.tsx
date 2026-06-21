/// <reference types="@react-three/fiber" />
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import Table from './Table';
import Bins from './Bins';
import HUD from './HUD';
import ItemSpawner from './ItemSpawner';
import { useGameStore } from '../store/gameStore';

export default function EcoSortScene() {
  const gameId = useGameStore((s: any) => s.gameId);
  return (
    <div className="w-full h-full relative bg-gradient-to-b from-[#7EC4CF] to-[#F6D6AD]">
      <HUD />
      <Canvas shadows camera={{ position: [0, 4, 8], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight 
          position={[5, 10, 5]} 
          intensity={1} 
          castShadow 
          shadow-mapSize={[1024, 1024]}
        />
        <Suspense fallback={null}>
          <Environment preset="city" />
          <Table />
          <Bins />
          <ItemSpawner key={gameId} />
          <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.5} far={10} color="#000000" />
        </Suspense>
      </Canvas>
    </div>
  );
}
