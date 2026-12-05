import React, { useRef, useLayoutEffect, Component } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import gsap from 'gsap';

/* -------------------------------------------------------------------------- */
/*  WebGL Error Boundary for graceful fallback                                */
/* -------------------------------------------------------------------------- */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // Graceful degradation
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/* -------------------------------------------------------------------------- */
/*  Minimal Monochrome Abstract 3D Composition                                */
/* -------------------------------------------------------------------------- */
function MinimalGeometricSculpture({ isDark, isMobile, reducedMotion, onRegisterParallax }) {
  const stageRef = useRef();
  const groupRef = useRef();
  const mainTorusRef = useRef();
  const innerCoreRef = useRef();
  const accentRingRef = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!stageRef.current || !groupRef.current) return;

      if (!reducedMotion) {
        // Gentle calm floating motion
        gsap.to(groupRef.current.position, {
          y: 0.12,
          duration: 3.6,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });

        // Subtle, unhurried rotation on monochrome shapes
        if (mainTorusRef.current) {
          gsap.to(mainTorusRef.current.rotation, {
            y: Math.PI * 2,
            duration: 36,
            ease: 'none',
            repeat: -1,
          });
          gsap.to(mainTorusRef.current.rotation, {
            x: 0.65,
            duration: 9,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }

        if (innerCoreRef.current) {
          gsap.to(innerCoreRef.current.rotation, {
            x: -Math.PI * 2,
            y: Math.PI * 2,
            duration: 42,
            ease: 'none',
            repeat: -1,
          });
        }

        if (accentRingRef.current) {
          gsap.to(accentRingRef.current.rotation, {
            z: -Math.PI * 2,
            duration: 32,
            ease: 'none',
            repeat: -1,
          });
        }
      }

      // Subtle mouse-following parallax on desktop
      if (!reducedMotion && !isMobile && onRegisterParallax) {
        const rotYTo = gsap.quickTo(stageRef.current.rotation, 'y', {
          duration: 0.9,
          ease: 'power3.out',
        });
        const rotXTo = gsap.quickTo(stageRef.current.rotation, 'x', {
          duration: 0.9,
          ease: 'power3.out',
        });

        onRegisterParallax((nx, ny) => {
          rotYTo(nx * 0.18);
          rotXTo(ny * 0.12);
        });
      }
    });

    return () => {
      onRegisterParallax?.(null);
      ctx.revert();
    };
  }, [isMobile, reducedMotion, onRegisterParallax]);

  const primarySurface = isDark ? '#E4E4E7' : '#262626';
  const secondarySurface = isDark ? '#27272A' : '#A3A3A3';
  const accentColor = isDark ? '#8B5CF6' : '#7C3AED';
  const wireColor = isDark ? '#52525B' : '#737373';

  return (
    <group ref={stageRef}>
      <group ref={groupRef} position={[0, -0.04, 0]}>
        {/* 1. Primary Brushed Monochrome Torus */}
        <mesh ref={mainTorusRef} rotation={[0.45, 0.2, 0.15]} castShadow>
          <torusGeometry args={[1.05, 0.22, 48, 128]} />
          <meshPhysicalMaterial
            color={primarySurface}
            metalness={0.88}
            roughness={0.18}
            clearcoat={0.6}
            clearcoatRoughness={0.15}
            envMapIntensity={isDark ? 1.35 : 1.15}
          />
        </mesh>

        {/* 2. Inner Minimal Faceted Geometric Core */}
        <group ref={innerCoreRef}>
          <mesh>
            <icosahedronGeometry args={[0.46, 0]} />
            <meshPhysicalMaterial
              color={secondarySurface}
              metalness={0.82}
              roughness={0.22}
              clearcoat={0.5}
              envMapIntensity={1.2}
            />
          </mesh>
          <mesh scale={1.16}>
            <icosahedronGeometry args={[0.46, 0]} />
            <meshBasicMaterial
              color={wireColor}
              wireframe
              transparent
              opacity={isDark ? 0.35 : 0.28}
            />
          </mesh>
        </group>

        {/* 3. Slender Outer Accent Ring */}
        <mesh ref={accentRingRef} rotation={[1.18, -0.35, 0]}>
          <torusGeometry args={[1.54, 0.014, 16, 128]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isDark ? 0.45 : 0.2}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Soft Ground Contact Shadow */}
      <ContactShadows
        position={[0, -1.65, 0]}
        opacity={isDark ? 0.55 : 0.2}
        scale={6.5}
        blur={2.6}
        far={3.5}
        color={isDark ? '#000000' : '#171717'}
      />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Minimal Fallback for No-WebGL Environments                                */
/* -------------------------------------------------------------------------- */
function MinimalFallback({ isDark }) {
  return (
    <div className="w-full h-full flex items-center justify-center relative select-none">
      <div
        className={`w-48 h-48 sm:w-56 sm:h-56 rounded-full border flex items-center justify-center ${isDark ? 'border-[#262626] bg-[#0A0A0A]' : 'border-[#E5E5E5] bg-white'
          }`}
      >
        <div
          className={`w-28 h-28 rounded-full border ${isDark ? 'border-[#8B5CF6]/50' : 'border-[#7C3AED]/40'
            } flex items-center justify-center`}
        >
          <div
            className={`w-10 h-10 rotate-45 border ${isDark ? 'border-white/40' : 'border-[#171717]/40'
              }`}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Exported Compact 3D Visual                                           */
/* -------------------------------------------------------------------------- */
export default function HeroScene3D({
  isDark = true,
  isMobile = false,
  reducedMotion = false,
  onRegisterParallax,
}) {
  return (
    <div className="w-full h-full relative" aria-hidden="true">
      <WebGLErrorBoundary fallback={<MinimalFallback isDark={isDark} />}>
        <React.Suspense fallback={<MinimalFallback isDark={isDark} />}>
          <Canvas
            shadows
            camera={{ position: [0, 0.15, 5.1], fov: 38 }}
            dpr={isMobile ? [1, 1.35] : [1, 1.75]}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            {/* Clean Offline Studio Lightformers */}
            <Environment resolution={256} frames={1}>
              <Lightformer
                form="rect"
                intensity={isDark ? 3.2 : 3.6}
                color="#FFFFFF"
                scale={[8, 4, 1]}
                position={[0, 5, 2]}
                rotation={[Math.PI / 2, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.2}
                color="#F4F4F5"
                scale={[2, 8, 1]}
                position={[-5, 1, 2]}
                rotation={[0, Math.PI / 2, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.6}
                color={isDark ? '#8B5CF6' : '#7C3AED'}
                scale={[1.5, 6, 1]}
                position={[5, 0, -2]}
                rotation={[0, -Math.PI / 2, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.4}
                color={isDark ? '#E4E4E7' : '#D4D4D8'}
                scale={[7, 2, 1]}
                position={[0, -2, 5]}
              />
            </Environment>

            {/* Controlled Neutral Studio Lighting */}
            <ambientLight intensity={isDark ? 0.45 : 0.75} />
            <directionalLight position={[5, 6, 5]} intensity={1.4} color="#FFFFFF" castShadow />
            <directionalLight position={[-4, -2, -3]} intensity={0.6} color="#E4E4E7" />

            <MinimalGeometricSculpture
              isDark={isDark}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
              onRegisterParallax={onRegisterParallax}
            />
          </Canvas>
        </React.Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
