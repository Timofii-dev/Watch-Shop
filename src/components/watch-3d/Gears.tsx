import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const WatchGears: React.FC = () => {
  const cageRef = useRef<THREE.Group>(null);
  const balanceRef = useRef<THREE.Group>(null);
  const hairspringRef = useRef<THREE.Mesh>(null);
  const escapementRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // 1. Tourbillon Cage: Rotates slowly (1 full rotation per minute, matching seconds)
    if (cageRef.current) {
      cageRef.current.rotation.z = -time * (Math.PI * 2 / 60);
    }

    // 2. Balance Wheel: Oscillates rapidly back and forth (approx. 4Hz frequency)
    if (balanceRef.current) {
      balanceRef.current.rotation.z = Math.sin(time * 16) * 0.8;
    }

    // 3. Hairspring (Balance spring): Pulsates in size in sync with balance wheel oscillation
    if (hairspringRef.current) {
      const scale = 1.0 + Math.abs(Math.sin(time * 16)) * 0.08;
      hairspringRef.current.scale.set(scale, scale, 1);
    }

    // 4. Escapement Wheel: Fast step-by-step ticking
    if (escapementRef.current) {
      escapementRef.current.rotation.z = time * 2;
    }
  });

  return (
    <group position={[0, 0, -0.03]}>
      {/* Background Plate / Mechanical Base (Brushed grey steel plate with ruby bearings) */}
      <mesh position={[0, 0, -0.05]}>
        <cylinderGeometry args={[1.05, 1.05, 0.02, 32]} />
        <meshStandardMaterial metalness={0.95} roughness={0.3} color="#1f2937" />
      </mesh>

      {/* Decorative metal engraving on back plate */}
      <mesh position={[0, 0, -0.038]}>
        <ringGeometry args={[0.3, 0.8, 32]} />
        <meshStandardMaterial metalness={1.0} roughness={0.2} color="#111827" side={THREE.DoubleSide} />
      </mesh>

      {/* Ruby Jewel Bearings on the backplate */}
      {[-0.4, 0.4].map((x, idx) => (
        <mesh key={idx} position={[x, x * 0.5, -0.035]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.02, 12]} />
          <meshStandardMaterial color="#ef4444" roughness={0.05} metalness={0.1} transparent opacity={0.95} />
        </mesh>
      ))}

      {/* 2. TOURBILLON ASSEMBLY (Exposed in center opening) */}
      <group ref={cageRef} position={[0, 0, 0.01]}>
        
        {/* Tourbillon Outer Carriage / Cage Ring */}
        <mesh position={[0, 0, 0]}>
          <ringGeometry args={[0.36, 0.4, 32]} />
          <meshStandardMaterial metalness={1.0} roughness={0.1} color="#d4af37" side={THREE.DoubleSide} />
        </mesh>

        {/* Carriage Crossbar Bridge (Steel bar supporting cage pivot) */}
        <mesh position={[0, 0, 0.005]}>
          <boxGeometry args={[0.74, 0.06, 0.02]} />
          <meshStandardMaterial metalness={1.0} roughness={0.15} color="#e5e7eb" />
        </mesh>

        {/* Center Bearing Hub (Gold) */}
        <mesh position={[0, 0, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.03, 16]} />
          <meshStandardMaterial metalness={1.0} roughness={0.1} color="#d4af37" />
        </mesh>
        
        {/* Center Ruby Pivot */}
        <mesh position={[0, 0, 0.025]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.02, 12]} />
          <meshStandardMaterial color="#ef4444" roughness={0.05} metalness={0.1} transparent opacity={0.9} />
        </mesh>

        {/* Escapement Pinion / Wheel (Steel gear next to center) */}
        <mesh ref={escapementRef} position={[0.18, 0.12, -0.02]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.02, 10]} />
          <meshStandardMaterial metalness={1.0} roughness={0.1} color="#9ca3af" />
        </mesh>

        {/* BALANCE WHEEL & HAIRSPRING (The ticking engine inside the tourbillon) */}
        <group ref={balanceRef} position={[0, 0, 0.03]}>
          
          {/* Glucydur Gold Balance Wheel (Fitted with weights on the rim for luxury detail) */}
          {/* Outer Balance Rim */}
          <mesh>
            <ringGeometry args={[0.26, 0.3, 32]} />
            <meshStandardMaterial metalness={1.0} roughness={0.08} color="#d4af37" side={THREE.DoubleSide} />
          </mesh>

          {/* Three Spokes of the Balance Wheel */}
          {Array.from({ length: 3 }).map((_, i) => {
            const angle = (i / 3) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.sin(angle) * 0.13, Math.cos(angle) * 0.13, 0.005]}
                rotation={[0, 0, -angle]}
              >
                <boxGeometry args={[0.03, 0.26, 0.015]} />
                <meshStandardMaterial metalness={1.0} roughness={0.1} color="#d4af37" />
              </mesh>
            );
          })}

          {/* Tiny adjustment screws on the balance rim (micro-detailing) */}
          {Array.from({ length: 6 }).map((_, i) => {
            const angle = (i / 6) * Math.PI * 2;
            const r = 0.28;
            return (
              <mesh
                key={i}
                position={[Math.sin(angle) * r, Math.cos(angle) * r, 0.005]}
                rotation={[0, 0, -angle]}
              >
                <cylinderGeometry args={[0.015, 0.015, 0.02, 6]} />
                <meshStandardMaterial metalness={1.0} color="#ffffff" />
              </mesh>
            );
          })}

          {/* Hairspring (Coiled balance spring - simulated using concentric loops) */}
          <group ref={hairspringRef} position={[0, 0, -0.015]}>
            {Array.from({ length: 5 }).map((_, i) => {
              const radius = 0.06 + i * 0.03;
              return (
                <mesh key={i}>
                  <ringGeometry args={[radius, radius + 0.006, 24]} />
                  <meshStandardMaterial metalness={0.9} roughness={0.2} color="#4b5563" side={THREE.DoubleSide} />
                </mesh>
              );
            })}
          </group>
        </group>
      </group>
    </group>
  );
};
