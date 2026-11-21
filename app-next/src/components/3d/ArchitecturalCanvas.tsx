'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Grid, Text } from '@react-three/drei';
import * as THREE from 'three';

interface ArchitecturalCanvasProps {
  stage: number; // 1: Foundation, 2: RCC Framing, 3: MEP Conduits, 4: Luxury Facade
  isExploded: boolean;
}

function BuildingModel({ stage, isExploded }: ArchitecturalCanvasProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mepPipesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating continuous rotation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.2 + 0.4;
    }
    if (mepPipesRef.current) {
      // Pulse emission for MEP conduits
      const pulse = (Math.sin(state.clock.elapsedTime * 2.5) + 1) * 0.5;
      mepPipesRef.current.children.forEach((child) => {
        if ((child as THREE.Mesh).material) {
          const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (mat.emissive) {
            mat.emissiveIntensity = 0.5 + pulse * 0.8;
          }
        }
      });
    }
  });

  const explodedOffset = isExploded ? 1.4 : 1.0;

  return (
    <group ref={groupRef} position={[0, -1.2, 0]}>
      {/* 1. FOUNDATION & SUB-TERRANEAN PILES */}
      <group position={[0, 0, 0]}>
        {/* Foundation Bed */}
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[4.4, 0.25, 4.4]} />
          <meshStandardMaterial
            color="#1e293b"
            roughness={0.7}
            metalness={0.2}
          />
        </mesh>

        {/* Foundation Piles */}
        {[-1.6, 1.6].map((x) =>
          [-1.6, 1.6].map((z) => (
            <mesh key={`pile-${x}-${z}`} position={[x, -0.4, z]}>
              <cylinderGeometry args={[0.2, 0.2, 0.8, 16]} />
              <meshStandardMaterial color="#0f172a" roughness={0.9} />
            </mesh>
          ))
        )}
      </group>

      {/* 2. STRUCTURAL RCC FRAMING (Visible from Stage 2 onwards) */}
      {stage >= 2 && (
        <group position={[0, 0.25 * explodedOffset, 0]}>
          {/* Ground Floor Columns */}
          {[-1.7, 0, 1.7].map((x) =>
            [-1.7, 0, 1.7].map((z) => (
              <mesh key={`col-g-${x}-${z}`} position={[x, 0.9, z]}>
                <boxGeometry args={[0.22, 1.5, 0.22]} />
                <meshStandardMaterial
                  color="#334155"
                  roughness={0.6}
                  metalness={0.3}
                />
              </mesh>
            ))
          )}

          {/* First Floor Slab */}
          <mesh position={[0, 1.7, 0]}>
            <boxGeometry args={[4.2, 0.18, 4.2]} />
            <meshStandardMaterial
              color="#475569"
              roughness={0.5}
              metalness={0.3}
            />
          </mesh>

          {/* First Floor Columns */}
          {[-1.7, 0, 1.7].map((x) =>
            [-1.7, 0, 1.7].map((z) => (
              <mesh key={`col-1-${x}-${z}`} position={[x, 2.5, z]}>
                <boxGeometry args={[0.2, 1.4, 0.2]} />
                <meshStandardMaterial
                  color="#334155"
                  roughness={0.6}
                  metalness={0.3}
                />
              </mesh>
            ))
          )}

          {/* Roof Slab */}
          <mesh position={[0, 3.25 * (isExploded ? 1.2 : 1.0), 0]}>
            <boxGeometry args={[4.2, 0.18, 4.2]} />
            <meshStandardMaterial
              color="#475569"
              roughness={0.5}
              metalness={0.3}
            />
          </mesh>
        </group>
      )}

      {/* 3. CONCEALED MEP CONDUITS & PIPING (Visible from Stage 3 onwards) */}
      {stage >= 3 && (
        <group ref={mepPipesRef} position={[0, 0.25 * explodedOffset, 0]}>
          {/* Vertical Soil & Waste Plumbing Stack (Blue glowing pipe) */}
          <mesh position={[-1.4, 1.8, -1.4]}>
            <cylinderGeometry args={[0.08, 0.08, 3.3, 16]} />
            <meshStandardMaterial
              color="#0284c7"
              emissive="#0284c7"
              emissiveIntensity={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* Water Supply Pressure Header (Cyan glowing pipe) */}
          <mesh position={[-1.2, 1.8, -1.4]}>
            <cylinderGeometry args={[0.05, 0.05, 3.3, 16]} />
            <meshStandardMaterial
              color="#06b6d4"
              emissive="#06b6d4"
              emissiveIntensity={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* Electrical Conduits (Amber glowing wiring lines) */}
          <mesh position={[0, 1.75, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.03, 0.03, 3.8, 12]} />
            <meshStandardMaterial
              color="#f59e0b"
              emissive="#f59e0b"
              emissiveIntensity={0.9}
            />
          </mesh>
          <mesh position={[0, 1.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 3.8, 12]} />
            <meshStandardMaterial
              color="#f59e0b"
              emissive="#f59e0b"
              emissiveIntensity={0.9}
            />
          </mesh>

          {/* Rooftop Water Storage Tank (Stage 3 & 4) */}
          <mesh position={[-1.0, 3.7 * (isExploded ? 1.2 : 1.0), -1.0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.65, 20]} />
            <meshStandardMaterial
              color="#0369a1"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </group>
      )}

      {/* 4. LUXURY ARCHITECTURAL FACADE & GLASS (Stage 4) */}
      {stage >= 4 && (
        <group position={[0, 0.25 * explodedOffset, 0]}>
          {/* Glass Curtain Front Wall */}
          <mesh position={[0, 1.7, 1.8]}>
            <boxGeometry args={[3.8, 2.8, 0.06]} />
            <meshPhysicalMaterial
              color="#38bdf8"
              transparent
              opacity={0.35}
              roughness={0.1}
              metalness={0.8}
              transmission={0.85}
              thickness={0.5}
            />
          </mesh>

          {/* Left Wall Paneling */}
          <mesh position={[-1.9, 1.7, 0]}>
            <boxGeometry args={[0.08, 2.8, 3.8]} />
            <meshStandardMaterial
              color="#1e293b"
              roughness={0.4}
              metalness={0.4}
            />
          </mesh>

          {/* Architectural Balcony Glass */}
          <mesh position={[0, 2.7, 2.1]}>
            <boxGeometry args={[3.0, 0.6, 0.04]} />
            <meshPhysicalMaterial
              color="#0ea5e9"
              transparent
              opacity={0.4}
              roughness={0.1}
            />
          </mesh>

          {/* Rooftop Solar Pergola & Terrace Garden Bed */}
          <mesh position={[0.8, 3.4 * (isExploded ? 1.2 : 1.0), 0.8]}>
            <boxGeometry args={[1.8, 0.12, 1.8]} />
            <meshStandardMaterial
              color="#065f46"
              roughness={0.8}
            />
          </mesh>
        </group>
      )}

      {/* Stage Indicator Floating Text */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        <Text
          position={[0, 4.4 * (isExploded ? 1.2 : 1.0), 0]}
          fontSize={0.28}
          color="#38bdf8"
          anchorX="center"
          anchorY="middle"
        >
          {stage === 1 && 'STAGE 1: RCC FOUNDATION & SUBTERRANEAN PILES'}
          {stage === 2 && 'STAGE 2: HEAVY RCC FRAMING & FLOOR SLABS'}
          {stage === 3 && 'STAGE 3: CONCEALED MEP, PLUMBING & ELECTRICAL'}
          {stage === 4 && 'STAGE 4: FUTURISTIC GLASS FACADE & LUXURY FINISH'}
        </Text>
      </Float>
    </group>
  );
}

export default function ArchitecturalCanvas({ stage, isExploded }: ArchitecturalCanvasProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [5.5, 4.0, 6.0], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.8]}
      >
        <color attach="background" args={['#041021']} />

        {/* Ambient & Directional Lighting */}
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 15, 8]} intensity={1.4} color="#f8fafc" />
        <directionalLight position={[-8, 6, -6]} intensity={0.6} color="#38bdf8" />
        <pointLight position={[0, 3, 0]} intensity={1.2} color="#0284c7" />

        {/* 3D Blueprint Ground Grid */}
        <Grid
          position={[0, -1.6, 0]}
          args={[14, 14]}
          cellSize={0.6}
          cellThickness={1}
          cellColor="#0c4a6e"
          sectionSize={2.4}
          sectionThickness={1.5}
          sectionColor="#0284c7"
          fadeDistance={18}
          fadeStrength={1.5}
        />

        {/* The Interactive Building Model */}
        <BuildingModel stage={stage} isExploded={isExploded} />

        {/* Orbit Controls with User Interaction Limits */}
        <OrbitControls
          enableZoom={true}
          minDistance={3.5}
          maxDistance={12}
          maxPolarAngle={Math.PI / 2 - 0.05}
          minPolarAngle={Math.PI / 6}
          enablePan={false}
          autoRotate={false}
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  );
}
