import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';
import * as random from 'maath/random/dist/maath-random.esm';

function DriftingField({ color }: { color: string }) {
  const ref = useRef<THREE.Points>(null);
  const [positions] = useState(
    () => random.inSphere(new Float32Array(1800), { radius: 1.5 }) as Float32Array
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.04;
      ref.current.rotation.x -= delta * 0.018;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color={color}
        size={0.0035}
        sizeAttenuation
        depthWrite={false}
        opacity={0.55}
      />
    </Points>
  );
}

export function AmbientParticlesCanvas({ theme }: { theme: 'dark' | 'light' }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-70">
      <Canvas dpr={[1, 1.25]} camera={{ position: [0, 0, 1.1] }} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <DriftingField color={theme === 'dark' ? '#38bdf8' : '#6366f1'} />
        </Suspense>
      </Canvas>
    </div>
  );
}
