/// <reference types="@react-three/fiber" />
import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { TrashItem } from '../data/items';
import { useGameStore } from '../store/gameStore';
import * as THREE from 'three';

import { Html } from '@react-three/drei';

const ItemMesh = ({ item }: { item: TrashItem }) => {
  let imgPath = '/SOWIE.webp';
  if (item.category === 'anorganik') imgPath = '/kuning.webp';
  if (item.category === 'b3') imgPath = '/merah.webp';

  return (
    <group>
      {/* Invisible hitbox for dragging */}
      <mesh castShadow receiveShadow visible={false}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      
      <Html center transform sprite pointerEvents="none" distanceFactor={2}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img 
            src={imgPath} 
            alt={item.name} 
            style={{ width: '80px', height: '80px', objectFit: 'contain', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))' }} 
            onError={(e) => {
              // Fallback to text box if image is missing
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement!.style.backgroundColor = item.color || '#fff';
              e.currentTarget.parentElement!.style.padding = '8px';
              e.currentTarget.parentElement!.style.borderRadius = '8px';
              e.currentTarget.parentElement!.style.border = '2px solid rgba(0,0,0,0.2)';
            }}
          />
          <span style={{ 
            fontSize: '12px', 
            fontWeight: 'bold', 
            color: '#1f2937', 
            background: 'rgba(255,255,255,0.9)', 
            padding: '2px 6px', 
            borderRadius: '12px',
            marginTop: '4px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            textAlign: 'center',
            maxWidth: '120px',
            wordWrap: 'break-word'
          }}>
            {item.name}
          </span>
        </div>
      </Html>
    </group>
  );
};

export default function DraggableItem({ item, onSorted }: { item: TrashItem, onSorted: (item: TrashItem, correct: boolean) => void }) {
  const [targetPosition, setTargetPosition] = useState<[number, number, number]>([0, 0.5, 0]);
  const [isDragging, setIsDragging] = useState(false);
  const ref = useRef<THREE.Group>(null);
  
  const addScore = useGameStore(s => s.addScore);
  const loseLife = useGameStore(s => s.loseLife);

  // Add random floating path using time offset
  const timeOffset = useMemo(() => Math.random() * 100, []);

  useFrame((state) => {
    if (ref.current) {
      if (!isDragging) {
         // Gentle floating animation when idle
         const dy = Math.sin(state.clock.elapsedTime * 2 + timeOffset) * 0.1;
         ref.current.position.lerp(new THREE.Vector3(targetPosition[0], targetPosition[1] + dy, targetPosition[2]), 0.1);
         ref.current.rotation.y += 0.01;
         ref.current.rotation.z = Math.sin(state.clock.elapsedTime + timeOffset) * 0.1;
         ref.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.2);
      } else {
         ref.current.position.lerp(new THREE.Vector3(...targetPosition), 0.3);
         ref.current.scale.lerp(new THREE.Vector3(1.3, 1.3, 1.3), 0.2);
         // slightly tilt when dragging
         ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -0.2, 0.1);
      }
    }
  });

  const onPointerDown = (e: any) => {
    e.stopPropagation();
    try {
      e.target.setPointerCapture(e.pointerId);
    } catch(err) {}
    setIsDragging(true);
  };

  const onPointerUp = (e: any) => {
    e.stopPropagation();
    if (!isDragging) return;
    try {
      e.target.releasePointerCapture(e.pointerId);
    } catch(err) {}
    setIsDragging(false);

    const newX = targetPosition[0];
    const newZ = targetPosition[2];

    const dropZ = newZ;
    let targetCategory = '';
    
    // Check hit radius with bins
    const distToOrganik = Math.hypot(newX - (-2.2), newZ - 2);
    const distToAnorganik = Math.hypot(newX - (0), newZ - 2);
    const distToB3 = Math.hypot(newX - (2.2), newZ - 2);
    
    if (distToOrganik < 1.0) targetCategory = 'organik';
    else if (distToAnorganik < 1.0) targetCategory = 'anorganik';
    else if (distToB3 < 1.0) targetCategory = 'b3';
    else if (dropZ > 1) {
       // fallback generic areas
       if (newX < -1) targetCategory = 'organik';
       else if (newX > 1) targetCategory = 'b3';
       else targetCategory = 'anorganik';
    }

    if (targetCategory) {
      const correct = targetCategory === item.category;
      if (correct) {
        addScore(10);
      } else {
        loseLife();
      }
      setTargetPosition([newX, -3, newZ]); // drop
      onSorted(item, correct);
    } else {
      setTargetPosition([0, 0.5, 0]);
    }
  };

  const onPointerMove = (e: any) => {
    if (isDragging) {
      e.stopPropagation();
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const hit = new THREE.Vector3();
      e.ray.intersectPlane(plane, hit);
      if (hit) {
        setTargetPosition([hit.x, 1, hit.z]);
      }
    }
  };

  const isOrganic = item.category === 'organik';

  return (
    <group 
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <group position={[0, 1.5, 0]}>
         {/* Drop shadow / floating effect indicator */}
         {isDragging && (
           <mesh position={[0, -2.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.3, 16]} />
              <meshBasicMaterial color="#000000" transparent opacity={0.2} />
           </mesh>
         )}
         <ItemMesh item={item} />
         
         {/* Cute eyes for some items? Let's just give it a bounce */}
      </group>
    </group>
  );
}
