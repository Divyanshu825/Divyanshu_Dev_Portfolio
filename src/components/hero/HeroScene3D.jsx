import React, { useRef, useMemo, useLayoutEffect, Component } from 'react';
import { Canvas } from '@react-three/fiber';
import { RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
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
    // Fall back gracefully
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/* -------------------------------------------------------------------------- */
/*  Safe Canvas rounded rectangle helper                                      */
/* -------------------------------------------------------------------------- */
function drawRoundRect(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/* -------------------------------------------------------------------------- */
/*  Procedural Studio Code Editor & Monochrome Glass Panel Textures           */
/* -------------------------------------------------------------------------- */
function createCodeEditorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Deep monochrome obsidian editor surface
  ctx.fillStyle = '#09090B';
  ctx.fillRect(0, 0, 1024, 640);

  // Extremely subtle top-right studio catchlight
  const sheen = ctx.createRadialGradient(820, 120, 10, 820, 120, 460);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.04)');
  sheen.addColorStop(1, 'transparent');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 1024, 640);

  // Top Title Bar
  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 0, 1024, 44);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.moveTo(0, 44);
  ctx.lineTo(1024, 44);
  ctx.stroke();

  // Minimal monochrome window controls
  [26, 46, 66].forEach((x, idx) => {
    ctx.beginPath();
    ctx.arc(x, 22, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = idx === 0 ? '#52525B' : idx === 1 ? '#3F3F46' : '#27272A';
    ctx.fill();
  });

  // Active Tab
  ctx.fillStyle = '#111114';
  ctx.fillRect(190, 6, 178, 38);
  ctx.fillStyle = '#22D3EE';
  ctx.fillRect(190, 6, 178, 2);
  ctx.font = 'bold 14px monospace';
  ctx.fillStyle = '#FAFAFA';
  ctx.fillText('architecture.ts', 210, 30);

  ctx.font = '14px monospace';
  ctx.fillStyle = '#71717A';
  ctx.fillText('api.gateway.js', 392, 30);
  ctx.fillText('mobile.tsx', 540, 30);

  // Left Explorer Sidebar
  ctx.fillStyle = '#070709';
  ctx.fillRect(0, 44, 190, 562);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.beginPath();
  ctx.moveTo(190, 44);
  ctx.lineTo(190, 606);
  ctx.stroke();

  ctx.font = 'bold 11px monospace';
  ctx.fillStyle = '#52525B';
  ctx.fillText('WORKSPACE', 20, 76);

  const tree = [
    { name: '▾ src', color: '#A1A1AA' },
    { name: '  ▾ core', color: '#A1A1AA' },
    { name: '    • architecture.ts', color: '#FAFAFA', active: true },
    { name: '    • schema.mongo.ts', color: '#A78BFA' },
    { name: '  ▾ services', color: '#A1A1AA' },
    { name: '    • api.gateway.js', color: '#22D3EE' },
    { name: '    • auth.jwt.ts', color: '#71717A' },
    { name: '  ▾ mobile', color: '#A1A1AA' },
    { name: '    • mobile.tsx', color: '#71717A' },
  ];
  tree.forEach((item, idx) => {
    const y = 110 + idx * 30;
    if (item.active) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(6, y - 17, 178, 24);
    }
    ctx.font = '12.5px monospace';
    ctx.fillStyle = item.color;
    ctx.fillText(item.name, 18, y);
  });

  // Active Code Line Highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.fillRect(191, 314, 833, 28);
  ctx.fillStyle = '#22D3EE';
  ctx.fillRect(191, 314, 2.5, 28);

  // Monochrome-dominant code with restrained violet/cyan accents
  const codeLines = [
    [
      { text: 'import ', c: '#A78BFA' },
      { text: '{ createPlatform } ', c: '#E4E4E7' },
      { text: 'from ', c: '#A78BFA' },
      { text: "'@studio/mern-core'", c: '#22D3EE' },
      { text: ';', c: '#71717A' },
    ],
    [
      { text: 'import ', c: '#A78BFA' },
      { text: '{ NativeBridge } ', c: '#E4E4E7' },
      { text: 'from ', c: '#A78BFA' },
      { text: "'@studio/mobile'", c: '#22D3EE' },
      { text: ';', c: '#71717A' },
    ],
    [],
    [
      { text: 'export const ', c: '#A78BFA' },
      { text: 'DigitalProduct ', c: '#FAFAFA' },
      { text: '= async () => {', c: '#A1A1AA' },
    ],
    [
      { text: '  const ', c: '#A78BFA' },
      { text: 'stack ', c: '#E4E4E7' },
      { text: '= [', c: '#71717A' },
      { text: "'React'", c: '#22D3EE' },
      { text: ', ', c: '#71717A' },
      { text: "'Node.js'", c: '#22D3EE' },
      { text: ', ', c: '#71717A' },
      { text: "'MongoDB'", c: '#22D3EE' },
      { text: ', ', c: '#71717A' },
      { text: "'Express'", c: '#22D3EE' },
      { text: '];', c: '#71717A' },
    ],
    [
      { text: '  const ', c: '#A78BFA' },
      { text: 'mobile ', c: '#E4E4E7' },
      { text: '= ', c: '#71717A' },
      { text: "'React Native'", c: '#22D3EE' },
      { text: ';', c: '#71717A' },
    ],
    [],
    [{ text: '  // Precision engineering for scale & clarity', c: '#52525B' }],
    [
      { text: '  return ', c: '#A78BFA' },
      { text: 'createPlatform({', c: '#FAFAFA' },
    ],
    [
      { text: '    architecture: ', c: '#D4D4D8' },
      { text: "'scalable'", c: '#22D3EE' },
      { text: ',', c: '#71717A' },
    ],
    [
      { text: '    latencyMs: ', c: '#D4D4D8' },
      { text: '14', c: '#A78BFA' },
      { text: ',', c: '#71717A' },
    ],
    [
      { text: '    experience: ', c: '#D4D4D8' },
      { text: "'intuitive'", c: '#22D3EE' },
      { text: ',', c: '#71717A' },
    ],
    [
      { text: '    productionReady: ', c: '#D4D4D8' },
      { text: 'true', c: '#FAFAFA' },
    ],
    [{ text: '  });', c: '#FAFAFA' }],
    [{ text: '};', c: '#A1A1AA' }],
  ];

  codeLines.forEach((tokens, i) => {
    const y = 96 + i * 31;
    ctx.font = '13.5px monospace';
    ctx.fillStyle = i === 7 ? '#22D3EE' : '#3F3F46';
    ctx.fillText(String(i + 1).padStart(2, '0'), 208, y);

    let x = 248;
    tokens.forEach((tok) => {
      ctx.font = '15.5px monospace';
      ctx.fillStyle = tok.c;
      ctx.fillText(tok.text, x, y);
      x += ctx.measureText(tok.text).width;
    });

    if (i === 7) {
      ctx.fillStyle = '#22D3EE';
      ctx.fillRect(x + 4, y - 14, 8, 18);
    }
  });

  // Minimalist Minimap
  for (let m = 0; m < 22; m++) {
    ctx.fillStyle = m % 4 === 0 ? 'rgba(34, 211, 238, 0.35)' : 'rgba(255, 255, 255, 0.1)';
    const w = 22 + ((m * 17) % 42);
    ctx.fillRect(938, 76 + m * 14, w, 4);
  }

  // Bottom Status Bar
  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 606, 1024, 34);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.moveTo(0, 606);
  ctx.lineTo(1024, 606);
  ctx.stroke();

  ctx.font = 'bold 12px monospace';
  ctx.fillStyle = '#22D3EE';
  ctx.fillText('● STUDIO BUILD', 20, 628);

  ctx.font = '12px monospace';
  ctx.fillStyle = '#71717A';
  ctx.fillText('main   TS 5.6   0 issues', 165, 628);
  ctx.fillStyle = '#A1A1AA';
  ctx.fillText('60 FPS', 940, 628);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createKeyboardTexture(isDark) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isDark ? '#070709' : '#18181B';
  ctx.fillRect(0, 0, 1024, 512);

  const rows = [14, 14, 13, 12, 8];
  const padX = 36;
  const padY = 36;
  const rowHeight = 80;
  const gap = 10;

  rows.forEach((cols, rIdx) => {
    const y = padY + rIdx * (rowHeight + gap);
    let x = padX;
    const totalAvail = 1024 - padX * 2 - (cols - 1) * gap;

    for (let c = 0; c < cols; c++) {
      let w = totalAvail / cols;
      if (rIdx === 4 && c === 3) {
        w = (totalAvail / cols) * 2.4;
      } else if (rIdx === 4) {
        w = (totalAvail - (totalAvail / cols) * 2.4) / (cols - 1);
      }

      ctx.fillStyle = isDark ? '#141418' : '#27272A';
      drawRoundRect(ctx, x, y, w, rowHeight, 10);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      x += w + gap;
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlassPanelTexture(variant, isDark) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');

  // Subtle monochrome frosted glass fill
  ctx.fillStyle = isDark ? 'rgba(12, 12, 16, 0.92)' : 'rgba(255, 255, 255, 0.95)';
  drawRoundRect(ctx, 0, 0, 512, 300, 22);
  ctx.fill();

  // Crisp hairline border
  ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 23, 42, 0.14)';
  ctx.lineWidth = 2.5;
  drawRoundRect(ctx, 2, 2, 508, 296, 20);
  ctx.stroke();

  if (variant === 'api') {
    ctx.font = 'bold 16px monospace';
    ctx.fillStyle = isDark ? '#A1A1AA' : '#475569';
    ctx.fillText('01 // API TELEMETRY', 28, 44);

    // Subtle status indicator
    ctx.beginPath();
    ctx.arc(36, 80, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#22D3EE';
    ctx.fill();

    ctx.font = 'bold 18px monospace';
    ctx.fillStyle = isDark ? '#FAFAFA' : '#0F172A';
    ctx.fillText('200 OK · 14ms P95', 52, 86);

    // Monochrome bars with single cyan highlight bar
    const heights = [34, 48, 38, 66, 56, 78, 48, 70, 88, 62, 74, 82];
    heights.forEach((h, i) => {
      ctx.fillStyle =
        i === 8
          ? '#06B6D4'
          : isDark
            ? 'rgba(255, 255, 255, 0.22)'
            : 'rgba(15, 23, 42, 0.16)';
      drawRoundRect(ctx, 28 + i * 38, 212 - h, 22, h, 5);
      ctx.fill();
    });

    ctx.font = '14px monospace';
    ctx.fillStyle = isDark ? '#71717A' : '#64748B';
    ctx.fillText('{ engine: "Node + Express", db: "MongoDB" }', 28, 258);
  } else {
    ctx.font = 'bold 16px monospace';
    ctx.fillStyle = isDark ? '#A1A1AA' : '#475569';
    ctx.fillText('02 // MOBILE RUNTIME', 28, 44);

    ctx.font = '16px monospace';
    ctx.fillStyle = isDark ? '#71717A' : '#64748B';
    ctx.fillText('<NativeViewport platform="iOS/Android">', 28, 96);
    ctx.fillStyle = isDark ? '#FAFAFA' : '#0F172A';
    ctx.fillText('  <Experience fps={60} sync="realtime" />', 28, 130);
    ctx.fillStyle = isDark ? '#71717A' : '#64748B';
    ctx.fillText('</NativeViewport>', 28, 164);

    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.1)';
    drawRoundRect(ctx, 28, 202, 456, 10, 5);
    ctx.fill();

    ctx.fillStyle = '#8B5CF6';
    drawRoundRect(ctx, 28, 202, 412, 10, 5);
    ctx.fill();

    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = isDark ? '#A78BFA' : '#6D28D9';
    ctx.fillText('✓ BUNDLE VERIFIED · PRODUCTION', 28, 258);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorShadowTexture(isDark) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 15, 256, 256, 256);
  if (isDark) {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.03)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.16)');
    grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.05)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  return new THREE.CanvasTexture(canvas);
}

/* -------------------------------------------------------------------------- */
/*  GSAP-Driven Monochrome Studio 3D Workspace                                */
/* -------------------------------------------------------------------------- */
function GSAPStudioWorkspace({ isDark, isMobile, reducedMotion, onRegisterParallax }) {
  const workspaceRef = useRef();
  const laptopRef = useRef();
  const apiPanelRef = useRef();
  const mobilePanelRef = useRef();
  const ringRef = useRef();
  const crystalRef = useRef();
  const prismRef = useRef();
  const pointerLightRef = useRef();
  const hasPlayedIntroRef = useRef(false);

  const codeTexture = useMemo(() => createCodeEditorTexture(), []);
  const keyboardTexture = useMemo(() => createKeyboardTexture(isDark), [isDark]);
  const apiTex = useMemo(() => createGlassPanelTexture('api', isDark), [isDark]);
  const mobileTex = useMemo(() => createGlassPanelTexture('mobile', isDark), [isDark]);
  const floorTex = useMemo(() => createFloorShadowTexture(isDark), [isDark]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!workspaceRef.current || !laptopRef.current) return;

      if (!reducedMotion) {
        const shouldPlayIntro = !hasPlayedIntroRef.current;
        hasPlayedIntroRef.current = true;

        if (shouldPlayIntro) {
          const introTl = gsap.timeline({ delay: 0.75, defaults: { ease: 'power3.out' } });

          introTl
            .fromTo(
              laptopRef.current.scale,
              { x: 0.74, y: 0.74, z: 0.74 },
              { x: 1, y: 1, z: 1, duration: 1.2 }
            )
            .fromTo(
              laptopRef.current.rotation,
              { x: 0.34, y: -0.75, z: -0.05 },
              { x: 0.14, y: -0.32, z: 0, duration: 1.3 },
              0
            );

          if (apiPanelRef.current && mobilePanelRef.current) {
            introTl
              .fromTo(
                apiPanelRef.current.scale,
                { x: 0.65, y: 0.65, z: 0.65 },
                { x: 1, y: 1, z: 1, duration: 0.85, ease: 'back.out(1.4)' },
                0.28
              )
              .fromTo(
                mobilePanelRef.current.scale,
                { x: 0.65, y: 0.65, z: 0.65 },
                { x: 1, y: 1, z: 1, duration: 0.85, ease: 'back.out(1.4)' },
                0.4
              );
          }
        }

        // Continuous gentle laptop floating & subtle oscillation
        gsap.to(laptopRef.current.position, {
          y: -0.22,
          duration: 3.0,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: shouldPlayIntro ? 1.25 : 0,
        });

        gsap.to(laptopRef.current.rotation, {
          x: 0.17,
          y: -0.25,
          z: 0.022,
          duration: 4.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: shouldPlayIntro ? 1.3 : 0,
        });

        // Subtle glass panels independent movement
        if (apiPanelRef.current) {
          gsap.to(apiPanelRef.current.position, {
            y: 1.26,
            x: -1.9,
            duration: 2.8,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
          gsap.to(apiPanelRef.current.rotation, {
            y: 0.42,
            z: -0.02,
            duration: 3.6,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }

        if (mobilePanelRef.current) {
          gsap.to(mobilePanelRef.current.position, {
            y: -0.42,
            x: 1.94,
            duration: 3.2,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
          gsap.to(mobilePanelRef.current.rotation, {
            y: -0.44,
            z: 0.06,
            duration: 4.0,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }

        // Minimal precision ring rotation
        if (ringRef.current) {
          gsap.to(ringRef.current.rotation, {
            z: Math.PI * 2,
            duration: isMobile ? 32 : 24,
            ease: 'none',
            repeat: -1,
          });
        }

        // Minimal 3D geometric accents
        if (crystalRef.current) {
          gsap.to(crystalRef.current.rotation, {
            x: Math.PI * 2,
            y: Math.PI * 2,
            duration: 16,
            ease: 'none',
            repeat: -1,
          });
          gsap.to(crystalRef.current.position, {
            y: -0.78,
            duration: 2.9,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }

        if (prismRef.current) {
          gsap.to(prismRef.current.rotation, {
            x: -Math.PI * 2,
            y: Math.PI * 2,
            duration: 20,
            ease: 'none',
            repeat: -1,
          });
          gsap.to(prismRef.current.position, {
            y: 1.56,
            duration: 3.4,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }
      }

      // Smooth mouse-following parallax via GSAP quickTo
      if (!reducedMotion && !isMobile && onRegisterParallax) {
        const rotYTo = gsap.quickTo(workspaceRef.current.rotation, 'y', {
          duration: 0.8,
          ease: 'power3.out',
        });
        const rotXTo = gsap.quickTo(workspaceRef.current.rotation, 'x', {
          duration: 0.8,
          ease: 'power3.out',
        });
        const posXTo = gsap.quickTo(workspaceRef.current.position, 'x', {
          duration: 0.8,
          ease: 'power3.out',
        });
        const posYTo = gsap.quickTo(workspaceRef.current.position, 'y', {
          duration: 0.8,
          ease: 'power3.out',
        });
        const lightXTo = pointerLightRef.current
          ? gsap.quickTo(pointerLightRef.current.position, 'x', {
              duration: 0.65,
              ease: 'power2.out',
            })
          : null;
        const lightYTo = pointerLightRef.current
          ? gsap.quickTo(pointerLightRef.current.position, 'y', {
              duration: 0.65,
              ease: 'power2.out',
            })
          : null;

        onRegisterParallax((nx, ny) => {
          rotYTo(nx * 0.22);
          rotXTo(ny * 0.13);
          posXTo(nx * 0.16);
          posYTo(-ny * 0.11);
          lightXTo?.(nx * 4.2);
          lightYTo?.(-ny * 4.2);
        });
      }
    });

    return () => {
      onRegisterParallax?.(null);
      ctx.revert();
    };
  }, [isMobile, reducedMotion, onRegisterParallax]);

  // Monochrome studio aluminum / obsidian finishes
  const chassisColor = isDark ? '#18181B' : '#D4D4D8';
  const bezelColor = '#050507';
  const trackpadColor = isDark ? '#0F0F12' : '#A1A1AA';

  return (
    <>
      <pointLight
        ref={pointerLightRef}
        position={[0, 1.2, 4]}
        intensity={isDark ? 1.5 : 1.1}
        color="#FFFFFF"
        distance={10}
      />

      <group ref={workspaceRef}>
        {/* Floating Studio Laptop */}
        <group ref={laptopRef} position={[0, -0.35, 0]} rotation={[0.14, -0.32, 0]}>
          {/* Base Unibody */}
          <RoundedBox args={[2.75, 0.085, 1.85]} radius={0.038} smoothness={4} position={[0, 0, 0]}>
            <meshStandardMaterial color={chassisColor} metalness={0.86} roughness={0.28} />
          </RoundedBox>

          {/* Keyboard Deck */}
          <mesh position={[0, 0.045, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.38, 1.05]} />
            <meshStandardMaterial map={keyboardTexture} roughness={0.65} metalness={0.25} />
          </mesh>

          {/* Trackpad */}
          <RoundedBox args={[0.92, 0.01, 0.56]} radius={0.005} position={[0, 0.044, 0.58]}>
            <meshStandardMaterial color={trackpadColor} metalness={0.75} roughness={0.22} />
          </RoundedBox>

          {/* Subtle Front Edge Indicator */}
          <mesh position={[0, 0.01, 0.926]}>
            <boxGeometry args={[0.42, 0.01, 0.008]} />
            <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={1.4} />
          </mesh>

          {/* Hinge */}
          <mesh position={[0, 0.052, -0.88]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 2.2, 24]} />
            <meshStandardMaterial color="#09090B" metalness={0.9} roughness={0.22} />
          </mesh>

          {/* Hinged Screen Lid */}
          <group position={[0, 0.058, -0.88]} rotation={[-0.24, 0, 0]}>
            <RoundedBox args={[2.75, 1.78, 0.055]} radius={0.028} smoothness={4} position={[0, 0.9, 0]}>
              <meshStandardMaterial color={chassisColor} metalness={0.88} roughness={0.24} />
            </RoundedBox>

            {/* Minimal Studio Back Emblem */}
            <mesh position={[0, 0.9, -0.03]}>
              <octahedronGeometry args={[0.11, 0]} />
              <meshStandardMaterial color="#E4E4E7" metalness={0.95} roughness={0.15} />
            </mesh>

            {/* Screen Bezel */}
            <RoundedBox args={[2.64, 1.67, 0.014]} radius={0.02} position={[0, 0.9, 0.024]}>
              <meshStandardMaterial color={bezelColor} metalness={0.35} roughness={0.15} />
            </RoundedBox>

            {/* Webcam LED */}
            <mesh position={[0, 1.7, 0.033]}>
              <sphereGeometry args={[0.012, 12, 12]} />
              <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.2} />
            </mesh>

            {/* Code Editor Screen */}
            <mesh position={[0, 0.89, 0.034]}>
              <planeGeometry args={[2.52, 1.54]} />
              <meshStandardMaterial
                map={codeTexture}
                emissiveMap={codeTexture}
                emissive="#FFFFFF"
                emissiveIntensity={isDark ? 0.58 : 0.42}
                roughness={0.2}
                metalness={0.08}
              />
            </mesh>

            {/* Subtle Neutral Screen Glow onto Keyboard */}
            <pointLight
              position={[0, 0.9, 0.85]}
              intensity={isDark ? 0.95 : 0.55}
              distance={3.2}
              color="#E2E8F0"
            />
          </group>
        </group>

        {/* Left-Top Subtle Glass Panel (API Telemetry) */}
        <group ref={apiPanelRef} position={[-1.84, 1.12, 0.35]} rotation={[0.08, 0.36, -0.04]}>
          <mesh>
            <planeGeometry args={[1.42, 0.84]} />
            <meshStandardMaterial
              map={apiTex}
              transparent
              opacity={0.96}
              emissiveMap={apiTex}
              emissive="#FFFFFF"
              emissiveIntensity={isDark ? 0.25 : 0.1}
              roughness={0.15}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* Right-Bottom Subtle Glass Panel (Mobile Build) */}
        <group ref={mobilePanelRef} position={[1.88, -0.56, 0.7]} rotation={[-0.06, -0.38, 0.04]}>
          <mesh>
            <planeGeometry args={[1.42, 0.84]} />
            <meshStandardMaterial
              map={mobileTex}
              transparent
              opacity={0.96}
              emissiveMap={mobileTex}
              emissive="#FFFFFF"
              emissiveIntensity={isDark ? 0.25 : 0.1}
              roughness={0.15}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* Minimal Precision Monochrome Orbital Ring */}
        <group rotation={[Math.PI / 2.4, 0.22, 0]} position={[0, -0.1, -0.35]}>
          <mesh ref={ringRef}>
            <torusGeometry args={[2.38, 0.009, 16, 128]} />
            <meshStandardMaterial
              color={isDark ? '#52525B' : '#94A3B8'}
              metalness={0.9}
              roughness={0.2}
              transparent
              opacity={isDark ? 0.55 : 0.45}
            />
            <mesh position={[2.38, 0, 0]}>
              <sphereGeometry args={[0.042, 16, 16]} />
              <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.6} />
            </mesh>
            <mesh position={[-2.38, 0, 0]}>
              <sphereGeometry args={[0.036, 16, 16]} />
              <meshStandardMaterial color="#A78BFA" emissive="#A78BFA" emissiveIntensity={1.4} />
            </mesh>
          </mesh>
        </group>

        {/* Minimal 3D Geometric Structure 1 (Monochrome Faceted Octahedron) */}
        <mesh ref={crystalRef} position={[-2.2, -0.92, -0.45]} scale={0.26}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={isDark ? '#E4E4E7' : '#334155'}
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>

        {/* Minimal 3D Geometric Structure 2 (Wireframe Icosahedron) */}
        <mesh ref={prismRef} position={[2.22, 1.4, -0.7]} scale={0.34}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={isDark ? '#A1A1AA' : '#475569'}
            wireframe
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Controlled Ground Studio Shadow / Catchlight */}
        <mesh position={[0, -1.05, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.2, 5.2]} />
          <meshBasicMaterial map={floorTex} transparent depthWrite={false} />
        </mesh>
      </group>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  2.5D Fallback for No-WebGL Environments                                   */
/* -------------------------------------------------------------------------- */
function WorkspaceFallback({ isDark }) {
  return (
    <div className="w-full h-full flex items-center justify-center relative select-none">
      <div
        className={`relative w-[300px] sm:w-[360px] rounded-2xl border p-5 shadow-2xl backdrop-blur-xl ${
          isDark
            ? 'bg-zinc-950/90 border-white/15 text-zinc-200'
            : 'bg-white/95 border-slate-200 text-slate-800'
        }`}
      >
        <div className="flex items-center gap-1.5 mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-500" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
          <span className="ml-2 text-[11px] font-mono opacity-60">architecture.ts</span>
        </div>
        <pre className="text-xs font-mono leading-relaxed overflow-hidden">
          <code className="text-violet-500 dark:text-violet-400">const</code>{' '}
          <code className="text-cyan-600 dark:text-cyan-400">stack</code> = [
          <code className="text-zinc-600 dark:text-zinc-300">'MERN'</code>,{' '}
          <code className="text-zinc-600 dark:text-zinc-300">'React Native'</code>];
        </pre>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Exported 3D Hero Scene Component                                     */
/* -------------------------------------------------------------------------- */
export default function HeroScene3D({
  isDark = true,
  isMobile = false,
  reducedMotion = false,
  onRegisterParallax,
}) {
  return (
    <div className="w-full h-full relative" aria-hidden="true">
      <WebGLErrorBoundary fallback={<WorkspaceFallback isDark={isDark} />}>
        <React.Suspense fallback={<WorkspaceFallback isDark={isDark} />}>
          <Canvas
            camera={{ position: [0, 0.35, 5.6], fov: 42 }}
            dpr={isMobile ? [1, 1.25] : [1, 1.75]}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
          >
            {/* Controlled Studio Lighting (Monochrome + subtle violet/cyan accents) */}
            <ambientLight intensity={isDark ? 0.65 : 1.05} />
            <directionalLight position={[6, 8, 6]} intensity={isDark ? 1.8 : 2.1} color="#FFFFFF" />
            <directionalLight position={[-6, 3, -4]} intensity={0.9} color="#E4E4E7" />
            <pointLight position={[-3.2, 2, 2.5]} intensity={isDark ? 0.95 : 0.6} color="#8B5CF6" />
            <pointLight position={[3.2, -1.5, 2.5]} intensity={isDark ? 0.95 : 0.6} color="#06B6D4" />

            {/* Fine Particle Details (reduced on mobile) */}
            {!reducedMotion && (
              <>
                <Sparkles
                  count={isMobile ? 12 : 28}
                  scale={7}
                  size={1.4}
                  speed={0.25}
                  color={isDark ? '#E4E4E7' : '#64748B'}
                  opacity={isDark ? 0.45 : 0.35}
                />
                <Sparkles
                  count={isMobile ? 6 : 14}
                  scale={6}
                  size={1.2}
                  speed={0.3}
                  color="#22D3EE"
                  opacity={isDark ? 0.45 : 0.3}
                />
              </>
            )}

            <GSAPStudioWorkspace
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
