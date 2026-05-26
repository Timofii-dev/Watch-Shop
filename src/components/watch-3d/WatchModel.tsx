import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WatchGears } from './Gears';
import type { DialColor, CaseMaterial, StrapMaterial } from '../../types/watch';

interface WatchModelProps {
  dialColor?: DialColor;
  caseMaterial?: CaseMaterial;
  strapMaterial?: StrapMaterial;
}

export const WatchModel: React.FC<WatchModelProps> = ({
  dialColor = 'skeleton',
  caseMaterial = 'steel',
  strapMaterial = 'steel',
}) => {
  const secondHandRef = useRef<THREE.Mesh>(null);
  const minuteHandRef = useRef<THREE.Mesh>(null);
  const hourHandRef = useRef<THREE.Mesh>(null);

  // Material setup helper
  const getCaseMaterial = (material: CaseMaterial) => {
    switch (material) {
      case 'rose_gold':
        return {
          color: '#dfb28c',
          metalness: 1.0,
          roughness: 0.15,
          clearcoat: 0.8,
          clearcoatRoughness: 0.1,
        };
      case 'black_carbon':
        return {
          color: '#1a1a1a',
          metalness: 0.3,
          roughness: 0.6,
          bumpScale: 0.05,
        };
      case 'steel':
      default:
        return {
          color: '#d8dbdf',
          metalness: 1.0,
          roughness: 0.1,
          clearcoat: 0.5,
          clearcoatRoughness: 0.1,
        };
    }
  };

  const getStrapMaterial = (material: StrapMaterial) => {
    switch (material) {
      case 'leather':
        return {
          color: '#3d2516', // Deep mahogany alligator brown
          metalness: 0.05,
          roughness: 0.75,
        };
      case 'rubber':
        return {
          color: '#111112', // Matte black
          metalness: 0.0,
          roughness: 0.9,
        };
      case 'steel':
      default:
        return getCaseMaterial(caseMaterial); // Matches the case
    }
  };

  const getDialColor = (color: DialColor) => {
    switch (color) {
      case 'emerald':
        return '#064e3b'; // Deep emerald green
      case 'blue':
        return '#0f172a'; // Deep ocean blue
      case 'black':
        return '#020205'; // Onyx black
      case 'skeleton':
      default:
        return 'transparent';
    }
  };

  const caseMat = getCaseMaterial(caseMaterial);
  const strapMat = getStrapMaterial(strapMaterial);
  const dialColHex = getDialColor(dialColor);

  // Dial layout: ring geometry to expose center mechanisms
  // Skeleton exposes almost everything, others leave a circular open-heart hole at the balance wheel (top-left)
  const isSkeleton = dialColor === 'skeleton';
  const dialInnerRadius = isSkeleton ? 0.95 : 0.45;

  useFrame(() => {
    const now = new Date();
    const secs = now.getSeconds() + now.getMilliseconds() / 1000;
    const mins = now.getMinutes() + secs / 60;
    const hours = (now.getHours() % 12) + mins / 60;

    // Negative rotation for clockwise sweep
    if (secondHandRef.current) {
      secondHandRef.current.rotation.z = -secs * (Math.PI * 2 / 60);
    }
    if (minuteHandRef.current) {
      minuteHandRef.current.rotation.z = -mins * (Math.PI * 2 / 60);
    }
    if (hourHandRef.current) {
      hourHandRef.current.rotation.z = -hours * (Math.PI * 2 / 12);
    }
  });

  // Render Bezel screws (luxury detailing, like Audemars Piguet Royal Oak)
  const bezelScrews = Array.from({ length: 8 }).map((_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    const radius = 1.18;
    return (
      <mesh
        key={i}
        position={[Math.sin(angle) * radius, Math.cos(angle) * radius, 0.165]}
        rotation={[0, 0, -angle]}
      >
        <cylinderGeometry args={[0.04, 0.04, 0.02, 6]} />
        <meshStandardMaterial
          metalness={1.0}
          roughness={0.05}
          color={caseMaterial === 'rose_gold' ? '#e0e0e0' : '#8a8a8a'} // silver screws accent
        />
      </mesh>
    );
  });

  // Render Dial Tick Marks (Hour Indices)
  const hourTicks = Array.from({ length: 12 }).map((_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const indexRadius = 0.98;
    return (
      <mesh
        key={i}
        position={[Math.sin(angle) * indexRadius, Math.cos(angle) * indexRadius, 0.11]}
        rotation={[0, 0, -angle]}
      >
        <boxGeometry args={[0.04, 0.12, 0.02]} />
        <meshStandardMaterial
          metalness={0.9}
          roughness={0.15}
          color={caseMaterial === 'rose_gold' ? '#dfb28c' : '#ffffff'}
        />
      </mesh>
    );
  });

  return (
    <group>
      {/* 1. Internal Gears Mechanical Movement */}
      <WatchGears />

      {/* 2. Main Watch Casing */}
      {/* Outer Case Cylinder */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 0.32, 64]} />
        <meshStandardMaterial {...caseMat} />
      </mesh>
      
      {/* Outer Bezel (Slightly raised edge) */}
      <mesh position={[0, 0, 0.15]}>
        <cylinderGeometry args={[1.26, 1.28, 0.06, 8]} /> {/* Octagonal AP-style bezel */}
        <meshStandardMaterial {...caseMat} />
      </mesh>

      {/* Bezel Screws */}
      {bezelScrews}

      {/* Crown / Winding Stem (Right side at 3-o'clock) */}
      <group position={[1.35, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <cylinderGeometry args={[0.15, 0.15, 0.2, 16]} />
          <meshStandardMaterial {...caseMat} />
        </mesh>
        {/* Decorative inner groove */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.03, 16]} />
          <meshStandardMaterial metalness={1.0} roughness={0.1} color="#1e293b" />
        </mesh>
      </group>

      {/* Chronograph Pushers (at 2-o'clock and 4-o'clock) */}
      <mesh position={[1.2, 0.65, 0]} rotation={[0, Math.PI / 2, Math.PI / 6]}>
        <cylinderGeometry args={[0.08, 0.08, 0.15, 12]} />
        <meshStandardMaterial {...caseMat} />
      </mesh>
      <mesh position={[1.2, -0.65, 0]} rotation={[0, Math.PI / 2, -Math.PI / 6]}>
        <cylinderGeometry args={[0.08, 0.08, 0.15, 12]} />
        <meshStandardMaterial {...caseMat} />
      </mesh>

      {/* 3. Dial Plate (Only rendered when not standard raw skeleton) */}
      {!isSkeleton && (
        <mesh position={[0, 0, 0.08]}>
          <ringGeometry args={[dialInnerRadius, 1.08, 64]} />
          <meshStandardMaterial
            metalness={0.7}
            roughness={0.2}
            color={dialColHex}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Transparent Sub-Dial Ring for Skeleton mode */}
      {isSkeleton && (
        <mesh position={[0, 0, 0.08]}>
          <ringGeometry args={[0.9, 1.08, 64]} />
          <meshStandardMaterial
            metalness={0.9}
            roughness={0.1}
            color={caseMaterial === 'rose_gold' ? '#4a3728' : '#1e1b18'}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Hour Tick Markers */}
      {hourTicks}

      {/* Brand Label Plaque (KRONOS at 12 o'clock) */}
      <mesh position={[0, 0.7, 0.09]}>
        <boxGeometry args={[0.4, 0.1, 0.01]} />
        <meshStandardMaterial
          metalness={0.9}
          roughness={0.1}
          color={caseMaterial === 'rose_gold' ? '#3d2b20' : '#18181b'}
        />
      </mesh>

      {/* 4. Watch Hands (Hour, Minute, Seconds) */}
      {/* Hour Hand (Thicker, Gold/Silver, lower z-index) */}
      <group ref={hourHandRef} position={[0, 0, 0.11]}>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[0.06, 0.5, 0.02]} />
          <meshStandardMaterial
            metalness={1.0}
            roughness={0.1}
            color={caseMaterial === 'rose_gold' ? '#dfb28c' : '#ffffff'}
          />
        </mesh>
      </group>

      {/* Minute Hand (Thinner, longer, middle z-index) */}
      <group ref={minuteHandRef} position={[0, 0, 0.13]}>
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[0.04, 0.8, 0.02]} />
          <meshStandardMaterial
            metalness={1.0}
            roughness={0.1}
            color={caseMaterial === 'rose_gold' ? '#dfb28c' : '#ffffff'}
          />
        </mesh>
      </group>

      {/* Second Hand (Extremely thin needle, Gold/Red accent, high z-index) */}
      <group ref={secondHandRef} position={[0, 0, 0.15]}>
        {/* Needle */}
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.015, 0.95, 0.01]} />
          <meshStandardMaterial
            metalness={0.9}
            roughness={0.1}
            color={caseMaterial === 'rose_gold' ? '#ef4444' : '#e5c158'} // Red or Gold accent
          />
        </mesh>
        {/* Tail counterbalance */}
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[0.025, 0.3, 0.01]} />
          <meshStandardMaterial
            metalness={0.9}
            roughness={0.1}
            color={caseMaterial === 'rose_gold' ? '#ef4444' : '#e5c158'}
          />
        </mesh>
        {/* Cap center spindle */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.04, 16]} />
          <meshStandardMaterial
            metalness={1.0}
            roughness={0.05}
            color={caseMaterial === 'rose_gold' ? '#dfb28c' : '#ffffff'}
          />
        </mesh>
      </group>

      {/* 5. Curved Straps (Top and Bottom attachments) */}
      {/* Top Strap Group */}
      <group position={[0, 1.45, -0.1]} rotation={[-Math.PI / 16, 0, 0]}>
        {strapMaterial === 'steel' ? (
          // Steel Oyster Links
          Array.from({ length: 4 }).map((_, i) => (
            <mesh key={i} position={[0, i * 0.3, -i * 0.08]}>
              <boxGeometry args={[0.8 - i * 0.04, 0.32, 0.08]} />
              <meshStandardMaterial {...strapMat} />
            </mesh>
          ))
        ) : (
          // Leather or Rubber Solid Strap
          <mesh position={[0, 0.45, -0.1]} rotation={[0, 0, 0]}>
            <boxGeometry args={[0.78, 1.0, 0.08]} />
            <meshStandardMaterial {...strapMat} />
          </mesh>
        )}
      </group>

      {/* Bottom Strap Group */}
      <group position={[0, -1.45, -0.1]} rotation={[Math.PI / 16, 0, 0]}>
        {strapMaterial === 'steel' ? (
          // Steel Oyster Links
          Array.from({ length: 4 }).map((_, i) => (
            <mesh key={i} position={[0, -i * 0.3, -i * 0.08]}>
              <boxGeometry args={[0.8 - i * 0.04, 0.32, 0.08]} />
              <meshStandardMaterial {...strapMat} />
            </mesh>
          ))
        ) : (
          // Leather or Rubber Solid Strap
          <mesh position={[0, -0.45, -0.1]} rotation={[0, 0, 0]}>
            <boxGeometry args={[0.78, 1.0, 0.08]} />
            <meshStandardMaterial {...strapMat} />
          </mesh>
        )}
      </group>

      {/* 6. Sapphire Crystal Glass Face (Optimized for high performance 60fps) */}
      <mesh position={[0, 0, 0.17]}>
        <cylinderGeometry args={[1.2, 1.2, 0.005, 32]} />
        <meshStandardMaterial
          roughness={0.05}
          metalness={0.95}
          transparent={true}
          opacity={0.15}
          color="#e0f2fe" // Sapphire blue tint glow
        />
      </mesh>
    </group>
  );
};
