'use client';

import React, { useState, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import {
  Layers,
  Sun,
  Moon,
  Sunset,
  Eye,
  Sliders,
  CheckCircle2
} from 'lucide-react';

// Floor Material Definitions
export interface FloorMaterialConfig {
  id: string;
  name: string;
  category: string;
  color: string;
  roughness: number;
  metalness: number;
  description: string;
}

export const FLOOR_MATERIALS: FloorMaterialConfig[] = [
  {
    id: 'carrara',
    name: 'Italian Carrara Marble',
    category: 'Imported Marble',
    color: '#f1f5f9',
    roughness: 0.08,
    metalness: 0.2,
    description: 'Mirror-polished Italian white marble with subtle natural gray veining and diamond seal.'
  },
  {
    id: 'granite',
    name: 'Nero Black Granite',
    category: 'Natural Stone',
    color: '#1e293b',
    roughness: 0.2,
    metalness: 0.35,
    description: 'Deep black granite with metallic crystal flecks and high-traffic anti-stain treatment.'
  },
  {
    id: 'chevron',
    name: 'Chevron Teak Parquet',
    category: 'Hardwood Flooring',
    color: '#92400e',
    roughness: 0.45,
    metalness: 0.05,
    description: 'Architectural chevron hardwood planks with warm satin polyurethane finish.'
  },
  {
    id: 'porcelain',
    name: '6x4 Large-Format Porcelain',
    category: 'Vitrified Slabs',
    color: '#e2e8f0',
    roughness: 0.15,
    metalness: 0.15,
    description: 'Seamless large-format porcelain slabs fixed with C2TE polymer adhesive and epoxy joints.'
  }
];

// Wall Color Definitions
export interface WallColorConfig {
  id: string;
  name: string;
  hex: string;
}

export const WALL_COLORS: WallColorConfig[] = [
  { id: 'alabaster', name: 'Warm Alabaster', hex: '#f8fafc' },
  { id: 'slate', name: 'Royal Charcoal Slate', hex: '#1e293b' },
  { id: 'champagne', name: 'Champagne Gold Silk', hex: '#d97706' },
  { id: 'emerald', name: 'Emerald Velvet Royale', hex: '#064e3b' }
];

interface RoomSceneProps {
  floorMaterial: FloorMaterialConfig;
  wallColor: WallColorConfig;
  lightingMode: 'day' | 'sunset' | 'night';
}

function Room3DModel({ floorMaterial, wallColor, lightingMode }: RoomSceneProps) {
  const roomGroupRef = useRef<THREE.Group>(null);
  const coveLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (coveLightRef.current) {
      // Gentle breathing glow for interior warm cove light
      coveLightRef.current.intensity = 1.2 + Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
    }
  });

  return (
    <group ref={roomGroupRef} position={[0, -1.0, 0]}>
      {/* 1. INTERACTIVE FLOOR (Target of tile/flooring switcher) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.0, 7.0]} />
        <meshStandardMaterial
          color={floorMaterial.color}
          roughness={floorMaterial.roughness}
          metalness={floorMaterial.metalness}
        />
      </mesh>

      {/* Subtle Floor Border / Skirting */}
      <mesh position={[0, 0.05, -3.45]}>
        <boxGeometry args={[7.0, 0.1, 0.1]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} />
      </mesh>
      <mesh position={[-3.45, 0.05, 0]}>
        <boxGeometry args={[0.1, 0.1, 7.0]} />
        <meshStandardMaterial color="#0f172a" roughness={0.5} />
      </mesh>

      {/* 2. INTERACTIVE BACK WALL (Target of wall colour switcher) */}
      <mesh position={[0, 2.0, -3.5]} receiveShadow>
        <planeGeometry args={[7.0, 4.0]} />
        <meshStandardMaterial
          color={wallColor.hex}
          roughness={0.65}
          metalness={0.05}
        />
      </mesh>

      {/* Architectural Acoustic Fluted Wood Accent Panel (Left side of back wall) */}
      <group position={[-2.2, 2.0, -3.42]}>
        {[-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].map((x) => (
          <mesh key={`flute-${x}`} position={[x, 0, 0]}>
            <boxGeometry args={[0.12, 3.8, 0.06]} />
            <meshStandardMaterial color="#78350f" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* 3. INTERACTIVE LEFT WALL */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-3.5, 2.0, 0]} receiveShadow>
        <planeGeometry args={[7.0, 4.0]} />
        <meshStandardMaterial
          color={wallColor.hex}
          roughness={0.7}
          metalness={0.05}
        />
      </mesh>

      {/* Modern Floor-to-Ceiling Patio Window Frame on Right Side */}
      <group position={[3.45, 2.0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {/* Exterior Glass Panel */}
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[5.0, 3.8]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            transparent
            opacity={0.3}
            roughness={0.05}
            transmission={0.9}
            thickness={0.2}
          />
        </mesh>
        {/* Black Aluminum Mullions */}
        {[-2.5, 0, 2.5].map((x) => (
          <mesh key={`mullion-${x}`} position={[x, 0, 0.02]}>
            <boxGeometry args={[0.08, 3.8, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.8} />
          </mesh>
        ))}
      </group>

      {/* 4. DESIGNER ARCHITECTURAL FALSE CEILING & COVE ILLUMINATION */}
      <group position={[0, 3.9, 0]}>
        {/* Main Ceiling Slab */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.0, 7.0]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.8} />
        </mesh>

        {/* Drop Gypsum Island with Cove Gap */}
        <mesh position={[0, -0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <boxGeometry args={[5.2, 5.2, 0.12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.7} />
        </mesh>

        {/* Warm Cove Point Light */}
        <pointLight
          ref={coveLightRef}
          position={[0, -0.3, 0]}
          color="#fef08a"
          intensity={lightingMode === 'night' ? 2.2 : 1.2}
          distance={6}
        />
      </group>

      {/* 5. MODERN LUXURY FURNITURE & ACCENTS */}
      {/* Floating Low-Profile Walnut Media Console */}
      <mesh position={[0.6, 0.35, -3.1]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.45, 0.65]} />
        <meshStandardMaterial color="#451a03" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Designer Brass Sculpture / Vase */}
      <mesh position={[1.5, 0.8, -3.1]} castShadow>
        <cylinderGeometry args={[0.12, 0.08, 0.45, 20]} />
        <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Minimalist Contemporary Lounge Armchair */}
      <group position={[-1.2, 0.45, 0.5]} rotation={[0, Math.PI / 5, 0]}>
        {/* Seat Cushion */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[1.1, 0.28, 1.0]} />
          <meshStandardMaterial color="#334155" roughness={0.7} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0, 0.45, -0.42]} castShadow>
          <boxGeometry args={[1.1, 0.7, 0.22]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>
        {/* Matte Gold Legs */}
        {[-0.45, 0.45].map((x) =>
          [-0.35, 0.35].map((z) => (
            <mesh key={`leg-${x}-${z}`} position={[x, -0.28, z]}>
              <cylinderGeometry args={[0.025, 0.015, 0.35, 12]} />
              <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.3} />
            </mesh>
          ))
        )}
      </group>

      {/* Floating Material Info Tag in 3D Space */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <Text
          position={[0, 2.9, -3.2]}
          fontSize={0.24}
          color="#0f172a"
          anchorX="center"
          anchorY="middle"
        >
          {`${floorMaterial.name.toUpperCase()} • ${wallColor.name.toUpperCase()}`}
        </Text>
      </Float>
    </group>
  );
}

export default function Interactive3DRoom() {
  const [activeFloor, setActiveFloor] = useState<FloorMaterialConfig>(FLOOR_MATERIALS[0]);
  const [activeWall, setActiveWall] = useState<WallColorConfig>(WALL_COLORS[0]);
  const [lightingMode, setLightingMode] = useState<'day' | 'sunset' | 'night'>('day');

  // Capability checks via useSyncExternalStore
  const hasWebGL = useSyncExternalStore(
    () => () => {},
    () => {
      if (typeof window === 'undefined') return true;
      try {
        const c = document.createElement('canvas');
        return Boolean(c.getContext('webgl') || c.getContext('experimental-webgl'));
      } catch {
        return false;
      }
    },
    () => true
  );

  const prefersReducedMotion = useSyncExternalStore(
    (callback) => {
      if (typeof window === 'undefined') return () => {};
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      mq.addEventListener('change', callback);
      return () => mq.removeEventListener('change', callback);
    },
    () => (typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false),
    () => false
  );

  return (
    <div className="w-full rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl space-y-0">
      {/* 3D Viewport Header HUD */}
      <div className="px-5 py-4 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-white">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-extrabold uppercase tracking-wider text-amber-400">
            Real-Time 3D Material Transformation Studio
          </span>
          <span className="hidden sm:inline-block text-slate-500">|</span>
          <span className="hidden sm:inline text-slate-300">PBR Physical Shaders</span>
        </div>

        {/* Lighting Atmosphere Mode Switcher */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setLightingMode('day')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold text-[11px] transition-colors ${
              lightingMode === 'day' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sun className="w-3 h-3" />
            <span className="hidden md:inline">Daylight</span>
          </button>
          <button
            onClick={() => setLightingMode('sunset')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold text-[11px] transition-colors ${
              lightingMode === 'sunset' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sunset className="w-3 h-3" />
            <span className="hidden md:inline">Golden Hour</span>
          </button>
          <button
            onClick={() => setLightingMode('night')}
            className={`px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold text-[11px] transition-colors ${
              lightingMode === 'night' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Moon className="w-3 h-3" />
            <span className="hidden md:inline">Night Cove</span>
          </button>
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[21/10] bg-[#060c18]">
        {hasWebGL && !prefersReducedMotion ? (
          <Canvas
            camera={{ position: [3.5, 3.0, 5.0], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            dpr={[1, 1.8]}
          >
            <color
              attach="background"
              args={[lightingMode === 'night' ? '#030712' : lightingMode === 'sunset' ? '#1c100a' : '#081120']}
            />

            {/* Dynamic Environment Lighting */}
            <ambientLight intensity={lightingMode === 'night' ? 0.4 : lightingMode === 'sunset' ? 0.7 : 0.9} />
            <directionalLight
              position={[8, 12, 6]}
              intensity={lightingMode === 'night' ? 0.3 : lightingMode === 'sunset' ? 2.0 : 1.6}
              color={lightingMode === 'sunset' ? '#fed7aa' : '#ffffff'}
              castShadow
            />
            <directionalLight
              position={[-6, 4, -4]}
              intensity={0.5}
              color={lightingMode === 'night' ? '#1e3a8a' : '#38bdf8'}
            />

            {/* Room 3D Model with Dynamic State */}
            <Room3DModel
              floorMaterial={activeFloor}
              wallColor={activeWall}
              lightingMode={lightingMode}
            />

            {/* Orbit Controls */}
            <OrbitControls
              enableZoom={true}
              minDistance={3.5}
              maxDistance={9.0}
              maxPolarAngle={Math.PI / 2 - 0.05}
              minPolarAngle={Math.PI / 8}
              dampingFactor={0.06}
            />
          </Canvas>
        ) : (
          /* Accessible 2D Fallback */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-slate-900">
            <h4 className="font-bold text-lg text-amber-400">Interactive Material Preview</h4>
            <p className="text-xs text-slate-300 max-w-md mt-1">
              Active Floor: <strong>{activeFloor.name}</strong> ({activeFloor.category})
            </p>
            <p className="text-xs text-slate-300 max-w-md mt-0.5">
              Active Wall: <strong>{activeWall.name}</strong>
            </p>
          </div>
        )}

        {/* Orbit Hint */}
        <div className="absolute top-4 right-4 z-10 pointer-events-none hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/70 border border-white/10 text-[10px] text-slate-300 backdrop-blur-md">
          <Eye className="w-3 h-3 text-amber-400" />
          <span>Click &amp; drag 3D room to orbit • Scroll to zoom</span>
        </div>
      </div>

      {/* Material Selection HUD Panel */}
      <div className="p-5 sm:p-6 bg-slate-900/95 border-t border-slate-800 space-y-5 text-white">
        {/* Floor Material Selector */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-200 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Select 3D Floor Tile / Surface Material:</span>
            </span>
            <span className="text-[11px] text-amber-400 font-semibold">{activeFloor.name}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {FLOOR_MATERIALS.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveFloor(m)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  activeFloor.id === m.id
                    ? 'bg-amber-500/10 border-amber-500 text-white shadow-lg shadow-amber-950/40 ring-1 ring-amber-500'
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/20"
                    style={{ backgroundColor: m.color }}
                  ></span>
                  {activeFloor.id === m.id && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  )}
                </div>
                <div className="font-bold text-xs truncate">{m.name}</div>
                <div className="text-[10px] text-slate-400">{m.category}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Wall Colour Selector */}
        <div className="space-y-2.5 pt-3 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-200 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-sky-400" />
              <span>Select Royale Interior Wall Palette:</span>
            </span>
            <span className="text-[11px] text-sky-400 font-semibold">{activeWall.name}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {WALL_COLORS.map((w) => (
              <button
                key={w.id}
                onClick={() => setActiveWall(w)}
                className={`p-2.5 rounded-xl border flex items-center gap-2.5 text-left transition-all ${
                  activeWall.id === w.id
                    ? 'bg-sky-500/10 border-sky-500 text-white ring-1 ring-sky-500'
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                  style={{ backgroundColor: w.hex }}
                ></span>
                <span className="text-xs font-semibold truncate">{w.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
