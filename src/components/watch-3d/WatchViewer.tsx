import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { WatchModel } from './WatchModel';
import type { DialColor, CaseMaterial, StrapMaterial } from '../../types/watch';

interface WatchViewerProps {
  dialColor?: DialColor;
  caseMaterial?: CaseMaterial;
  strapMaterial?: StrapMaterial;
  autoRotate?: boolean;
  mouseParallax?: boolean;
  enableZoom?: boolean;
}

// Scene wrapper to handle framing, auto-rotation, and mouse parallax tilting
const WatchScene: React.FC<WatchViewerProps> = ({
  dialColor,
  caseMaterial,
  strapMaterial,
  autoRotate = true,
  mouseParallax = true,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // 1. Gentle floating animation (Up and down floating motion)
    groupRef.current.position.y = Math.sin(time * 1.5) * 0.12;

    // 2. Mouse Parallax and Auto-rotation combined
    const targetYRotation = mouseParallax
      ? (state.pointer.x * 0.4) + (autoRotate ? time * 0.15 : 0)
      : (autoRotate ? time * 0.15 : 0);

    const targetXRotation = mouseParallax
      ? -state.pointer.y * 0.3
      : 0;

    // Smoothly interpolate current rotation to target rotation (Lerping)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetYRotation,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetXRotation,
      0.05
    );
  });

  return (
    <group ref={groupRef}>
      <WatchModel
        dialColor={dialColor}
        caseMaterial={caseMaterial}
        strapMaterial={strapMaterial}
      />
    </group>
  );
};

export const WatchViewer: React.FC<WatchViewerProps> = ({
  dialColor = 'skeleton',
  caseMaterial = 'steel',
  strapMaterial = 'steel',
  autoRotate = true,
  mouseParallax = true,
  enableZoom = true,
}) => {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      {/* 3D Loading Fallback */}
      <Suspense
        fallback={
          <div className="absolute inset-0 flex items-center justify-center bg-transparent">
            <div className="flex flex-col items-center gap-4">
              {/* Luxury gold loading ring */}
              <div className="w-12 h-12 border-2 border-neutral-800 border-t-gold-500 rounded-full animate-spin"></div>
              <span className="text-neutral-500 text-xs font-medium uppercase tracking-widest font-display animate-pulse">
                Calibrating...
              </span>
            </div>
          </div>
        }
      >
        <Canvas
          shadows
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          className="w-full h-full bg-transparent"
        >
          {/* Ambient light for general fill */}
          <ambientLight intensity={0.65} />

          {/* High-contrast Spotlight for shadows and steel specular reflections */}
          <spotLight
            position={[8, 8, 8]}
            angle={0.25}
            penumbra={1}
            intensity={2.4}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
          />

          {/* Back lighting to isolate watch silhouette */}
          <directionalLight position={[-6, 6, -6]} intensity={0.9} color="#e0f2fe" />

          {/* Golden glow front-fill light */}
          <directionalLight position={[0, -5, 5]} intensity={0.5} color="#fef08a" />

          {/* Standard studio HDR map for glossy metallic clearcoat reflections */}
          <Environment preset="studio" />

          <WatchScene
            dialColor={dialColor}
            caseMaterial={caseMaterial}
            strapMaterial={strapMaterial}
            autoRotate={autoRotate}
            mouseParallax={mouseParallax}
          />

          {/* Soft contact shadows on the bottom floor */}
          <ContactShadows
            position={[0, -1.8, 0]}
            opacity={0.45}
            scale={6}
            blur={2.4}
            far={3}
          />

          <OrbitControls
            enableZoom={enableZoom}
            enablePan={false}
            minDistance={2.5}
            maxDistance={5.5}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI * 3 / 4}
          />
        </Canvas>
      </Suspense>
    </div>
  );
};
