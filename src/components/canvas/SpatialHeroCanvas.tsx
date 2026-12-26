import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

export type SpatialMode = 'workstation' | 'prism' | 'constellation';

interface SpatialHeroCanvasProps {
  theme: 'dark' | 'light';
  mode: SpatialMode;
  onPulse?: () => void;
}

function createScreenTexture(theme: 'dark' | 'light'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Deep display backdrop
    const grad = ctx.createLinearGradient(0, 0, 768, 480);
    grad.addColorStop(0, '#070b18');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 480);

    // Subtle aurora glow on screen
    const glow = ctx.createRadialGradient(580, 120, 20, 580, 120, 280);
    glow.addColorStop(0, 'rgba(16, 185, 129, 0.35)');
    glow.addColorStop(0.5, 'rgba(99, 102, 241, 0.18)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 768, 480);

    // Top macOS window chrome
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(28, 24, 712, 42);
    ['#fb7185', '#fbbf24', '#34d399'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(54 + i * 22, 45, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 17px monospace';
    ctx.fillText('harish-os://mcp-automation & reverse-eng', 135, 51);

    // Code & telemetry lines
    const lines = [
      { color: '#10b981', text: '$ mcp.connect("claude-antigravity-mcp")' },
      { color: '#38bdf8', text: '  ✓ Automated 70% of work actions on command' },
      { color: '#f5b942', text: '  ★ Game Changer Rating 2025 unlocked' },
      { color: '#a5b4fc', text: '$ reverse_engineer.inspect("target.apk")' },
      { color: '#cbd5e1', text: '  → Decoded API & storage layer (0 runtime cost)' },
      { color: '#10b981', text: '  → Rebuilt clean modern app architecture ✓' },
      { color: '#e2e8f0', text: '$ freelance.status({ city: "Chennai", open: true })' },
    ];

    ctx.font = '500 19px monospace';
    lines.forEach((line, i) => {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 44, 114 + i * 38);
    });

    // Bottom status widgets
    const cards = [
      { label: 'MCP ENGINE', val: '70% AUTO', color: '#10b981' },
      { label: 'REV-ENG', val: 'REBUILT', color: '#38bdf8' },
      { label: 'CLOUD C3', val: 'AWS + GCP', color: '#f5b942' },
    ];
    cards.forEach((card, i) => {
      const x = 44 + i * 228;
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(x, 378, 210, 72);
      ctx.strokeStyle = card.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 378, 210, 72);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 13px monospace';
      ctx.fillText(card.label, x + 16, 405);
      ctx.fillStyle = card.color;
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(card.val, x + 16, 434);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = theme === 'dark' ? 8 : 4;
  return tex;
}

function createBadgeTexture(label: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0c1324';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, 228, 228);

    ctx.fillStyle = accent;
    ctx.font = 'bold 50px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function SpatialStage({
  theme,
  mode,
  pulseCount,
}: {
  theme: 'dark' | 'light';
  mode: SpatialMode;
  pulseCount: number;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const orbitsRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const lastPulseRef = useRef(0);
  const burstRef = useRef(0);

  const screenTex = useMemo(() => createScreenTexture(theme), [theme]);
  const badgeTexs = useMemo(
    () => [
      { tex: createBadgeTexture('MCP', '#10b981'), pos: [2.15, 0.85, 0.45] as [number, number, number] },
      { tex: createBadgeTexture('REV', '#38bdf8'), pos: [-2.15, 0.65, 0.55] as [number, number, number] },
      { tex: createBadgeTexture('AWS', '#f5b942'), pos: [1.85, -0.85, -0.4] as [number, number, number] },
      { tex: createBadgeTexture('3D', '#818cf8'), pos: [-1.85, -0.75, -0.45] as [number, number, number] },
    ],
    []
  );

  const titanium = theme === 'dark' ? '#cbd5e1' : '#94a3b8';
  const obsidian = '#0b1020';

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    elapsedRef.current += delta;
    const t = elapsedRef.current;

    if (pulseCount !== lastPulseRef.current) {
      lastPulseRef.current = pulseCount;
      burstRef.current = 1;
    }
    burstRef.current = THREE.MathUtils.lerp(burstRef.current, 0, 1 - Math.exp(-5 * delta));

    const damp = 1 - Math.exp(-4.2 * delta);
    if (rootRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = -0.25 + state.pointer.x * 0.42 + Math.sin(t * 0.5) * 0.08;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, damp);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY + burstRef.current * 0.9,
        damp
      );
      rootRef.current.scale.setScalar(1 + burstRef.current * 0.12);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.28;
    }
    if (orbitsRef.current) {
      orbitsRef.current.rotation.y = t * 0.22;
    }
  });

  return (
    <group ref={rootRef}>
      <Float speed={1.9} rotationIntensity={0.2} floatIntensity={0.45}>
        {mode === 'workstation' && (
          <group position={[0, -0.15, 0]}>
            {/* Brushed Titanium MacBook Base */}
            <RoundedBox args={[2.75, 0.11, 1.85]} radius={0.05} smoothness={4} position={[0, -0.62, 0.25]}>
              <meshStandardMaterial color={titanium} metalness={0.86} roughness={0.22} />
            </RoundedBox>
            {/* Keyboard & Trackpad inset */}
            <mesh position={[0, -0.555, 0.06]}>
              <boxGeometry args={[2.25, 0.02, 0.85]} />
              <meshStandardMaterial color="#111827" roughness={0.5} metalness={0.3} />
            </mesh>
            <mesh position={[0, -0.558, 0.78]}>
              <boxGeometry args={[0.92, 0.015, 0.52]} />
              <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.25} />
            </mesh>

            {/* Display Lid angled cleanly */}
            <group position={[0, -0.56, -0.64]} rotation={[-0.22, 0, 0]}>
              <RoundedBox args={[2.75, 1.78, 0.08]} radius={0.05} smoothness={4} position={[0, 0.89, 0]}>
                <meshStandardMaterial color={titanium} metalness={0.88} roughness={0.2} />
              </RoundedBox>
              {/* Screen Bezel */}
              <mesh position={[0, 0.89, 0.042]}>
                <planeGeometry args={[2.62, 1.66]} />
                <meshStandardMaterial color={obsidian} roughness={0.25} />
              </mesh>
              {/* Glowing Live Screen Texture */}
              <mesh position={[0, 0.89, 0.046]}>
                <planeGeometry args={[2.5, 1.54]} />
                <meshBasicMaterial map={screenTex} />
              </mesh>
            </group>
          </group>
        )}

        {mode === 'prism' && (
          <group>
            {/* Precision Titanium & Emerald Glass Core */}
            <RoundedBox args={[1.65, 1.65, 1.65]} radius={0.18} smoothness={5}>
              <meshPhysicalMaterial
                color="#6366f1"
                metalness={0.2}
                roughness={0.08}
                transmission={0.62}
                thickness={1.4}
                ior={1.45}
                emissive="#10b981"
                emissiveIntensity={0.18}
              />
            </RoundedBox>
            <mesh rotation={[0.5, 0.6, 0]}>
              <octahedronGeometry args={[0.72, 0]} />
              <meshStandardMaterial
                color="#f5b942"
                metalness={0.92}
                roughness={0.16}
                emissive="#f5b942"
                emissiveIntensity={0.35}
              />
            </mesh>
          </group>
        )}

        {mode === 'constellation' && (
          <group>
            <mesh>
              <torusKnotGeometry args={[0.88, 0.22, 160, 28]} />
              <meshStandardMaterial
                color="#10b981"
                metalness={0.88}
                roughness={0.16}
                emissive="#6366f1"
                emissiveIntensity={0.32}
              />
            </mesh>
          </group>
        )}

        {/* Precision Titanium Halo Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0.15, 0]} position={[0, -0.1, 0]}>
          <torusGeometry args={[2.22, 0.018, 16, 110]} />
          <meshStandardMaterial color="#f5b942" emissive="#f5b942" emissiveIntensity={0.45} metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Orbiting Spatial Glass Skill Cubes */}
        <group ref={orbitsRef}>
          {badgeTexs.map((item, idx) => (
            <Float key={idx} speed={2.2 + idx * 0.3} floatIntensity={0.35}>
              <mesh position={item.pos} rotation={[0.2, idx * 0.7, 0.1]}>
                <boxGeometry args={[0.42, 0.42, 0.42]} />
                <meshStandardMaterial map={item.tex} metalness={0.5} roughness={0.2} />
              </mesh>
            </Float>
          ))}
        </group>
      </Float>

      <Sparkles
        count={45}
        scale={6}
        size={2.1}
        speed={0.35}
        opacity={theme === 'dark' ? 0.6 : 0.4}
        color="#10b981"
      />
    </group>
  );
}

export function SpatialHeroCanvas({ theme, mode, onPulse }: SpatialHeroCanvasProps) {
  const [pulseCount, setPulseCount] = useState(0);

  return (
    <WebGLErrorBoundary>
      <div
        onClick={() => {
          setPulseCount((c) => c + 1);
          onPulse?.();
        }}
        title="Drag to orbit · Click to pulse"
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0.3, 0.55, 5.75], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={theme === 'dark' ? 0.75 : 1.0} />
          <directionalLight position={[5, 7, 5]} intensity={2.2} color="#ffffff" />
          <pointLight position={[-4, 3, 4]} intensity={1.8} color="#10b981" />
          <pointLight position={[4, -2, 3]} intensity={1.6} color="#6366f1" />
          <pointLight position={[0, 3, -3]} intensity={1.2} color="#f5b942" />
          <Suspense fallback={null}>
            <SpatialStage theme={theme} mode={mode} pulseCount={pulseCount} />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.07}
            rotateSpeed={0.75}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
