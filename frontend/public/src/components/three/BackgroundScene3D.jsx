import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useInViewport } from '../../hooks/useInViewport.js';

function ScrollLinkedParticles() {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 14;
      arr[i * 3 + 1] = (((i * 137) % 100) / 100 - 0.5) * 9;
      arr[i * 3 + 2] = (((i * 29) % 100) / 100 - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const scrollProgress =
      typeof window !== 'undefined'
        ? Math.min(1, window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight))
        : 0;

    state.camera.position.y = -scrollProgress * 1.4;
    state.camera.position.z = 5.5 - scrollProgress * 0.8;

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
      pointsRef.current.rotation.x = scrollProgress * 0.35;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#38bdf8" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

export default function BackgroundScene3D() {
  const containerRef = useRef(null);
  const inView = useInViewport(containerRef, '50px');

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 opacity-70">
      <Canvas
        dpr={[1, 1.4]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0, 0, 5.5], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      >
        <ScrollLinkedParticles />
      </Canvas>
    </div>
  );
}
