import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Interactive Central Core Sphere
function CoreSphere({ mousePosition }) {
  const meshRef = useRef();
  const wireframeRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Natural fluid rotation
      meshRef.current.rotation.x += delta * 0.25;
      meshRef.current.rotation.y += delta * 0.35;

      // Subtle mouse tracking interpolation
      const targetX = (mousePosition.current.x * Math.PI) / 6;
      const targetY = (mousePosition.current.y * Math.PI) / 6;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX * 0.6, 0.05);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY * 0.6, 0.05);
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x -= delta * 0.2;
      wireframeRef.current.rotation.y -= delta * 0.25;
    }
  });

  return (
    <group>
      {/* Inner Distorted Glowing Sphere */}
      <Sphere ref={meshRef} args={[1.65, 64, 64]} scale={1.1}>
        <MeshDistortMaterial
          color="#8B5CF6"
          attach="material"
          distort={0.42}
          speed={2.2}
          roughness={0.15}
          metalness={0.85}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#3B0764"
          emissiveIntensity={0.6}
        />
      </Sphere>

      {/* Outer futuristic geometric wireframe cage */}
      <mesh ref={wireframeRef} scale={2.05}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#06B6D4"
          wireframe
          transparent
          opacity={0.35}
          emissive="#06B6D4"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
}

// Floating Geometric Orbiters
function FloatingElements() {
  const octaRef = useRef();
  const dodecaRef = useRef();
  const torusRef = useRef();

  useFrame((state, delta) => {
    if (octaRef.current) {
      octaRef.current.rotation.x += delta * 0.5;
      octaRef.current.rotation.y += delta * 0.4;
    }
    if (dodecaRef.current) {
      dodecaRef.current.rotation.x -= delta * 0.4;
      dodecaRef.current.rotation.z += delta * 0.3;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.6;
      torusRef.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <>
      {/* Floating Octahedron */}
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2} position={[-2.7, 1.6, -0.5]}>
        <mesh ref={octaRef} scale={0.55}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#06B6D4"
            roughness={0.2}
            metalness={0.9}
            emissive="#0891B2"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>

      {/* Floating Dodecahedron */}
      <Float speed={3} rotationIntensity={1.8} floatIntensity={2.5} position={[2.8, -1.4, 0.2]}>
        <mesh ref={dodecaRef} scale={0.6}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#A855F7"
            roughness={0.15}
            metalness={0.85}
            emissive="#7E22CE"
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>

      {/* Floating Torus Knot */}
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.8} position={[2.5, 1.8, -1]}>
        <mesh ref={torusRef} scale={0.35}>
          <torusKnotGeometry args={[1, 0.3, 64, 16]} />
          <meshStandardMaterial
            color="#38BDF8"
            wireframe
            transparent
            opacity={0.65}
            emissive="#0284C7"
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>
    </>
  );
}

// Dynamic Mouse Follower Light
function DynamicLight({ mousePosition }) {
  const lightRef = useRef();

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x = mousePosition.current.x * 5;
      lightRef.current.position.y = mousePosition.current.y * 5;
    }
  });

  return <pointLight ref={lightRef} position={[0, 0, 4]} intensity={2.5} color="#C084FC" distance={10} />;
}

// Fallback 2D Animated Canvas if WebGL is unavailable or on low-power devices
function FallbackCanvas() {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 blur-2xl opacity-40 animate-pulse-slow" />
      <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-purple-500/40 animate-spin-slow" />
      <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-cyan-400/30 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
    </div>
  );
}

export default function HeroScene3D() {
  const mousePosition = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const { clientX, clientY } = e;
    const width = window.innerWidth;
    const height = window.innerHeight;
    mousePosition.current = {
      x: (clientX / width) * 2 - 1,
      y: -(clientY / height) * 2 + 1,
    };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="w-full h-full relative cursor-grab active:cursor-grabbing"
      aria-hidden="true"
    >
      <React.Suspense fallback={<FallbackCanvas />}>
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          dpr={[1, 1.8]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          {/* Ambient & Directional Lighting */}
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={1.8} color="#FFFFFF" />
          <directionalLight position={[-10, -10, -5]} intensity={1.2} color="#06B6D4" />
          <DynamicLight mousePosition={mousePosition} />

          {/* Sparkles / Cosmic Digital Dust */}
          <Sparkles count={70} scale={8} size={2.5} speed={0.4} color="#C084FC" opacity={0.6} />
          <Sparkles count={40} scale={6} size={2} speed={0.6} color="#38BDF8" opacity={0.7} />

          {/* Central Animated Sphere */}
          <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
            <CoreSphere mousePosition={mousePosition} />
          </Float>

          {/* Orbiting Geometric Elements */}
          <FloatingElements />
        </Canvas>
      </React.Suspense>
    </div>
  );
}
