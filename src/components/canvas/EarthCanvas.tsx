import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload, useGLTF } from '@react-three/drei';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function GlobeModel() {
  const earth = useGLTF('/planet/scene.gltf');
  return <primitive object={earth.scene} scale={2.45} position-y={0} rotation-y={0} />;
}

export function EarthCanvas() {
  return (
    <WebGLErrorBoundary>
      <div className="h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          shadows="percentage"
          frameloop="demand"
          dpr={[1, 1.75]}
          gl={{ preserveDrawingBuffer: true, alpha: true, antialias: true }}
          camera={{
            fov: 45,
            near: 0.1,
            far: 200,
            position: [-4, 3, 6],
          }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 5, 5]} intensity={1.1} />
          <Suspense fallback={null}>
            <OrbitControls
              autoRotate
              autoRotateSpeed={1.4}
              enableZoom={false}
              enablePan={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
            />
            <GlobeModel />
            <Preload all />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

useGLTF.preload('/planet/scene.gltf');
