import { useMemo, useRef } from 'react';
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useInViewport } from '../../hooks/useInViewport.js';

function createLaptopScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 640, 400);
  grad.addColorStop(0, '#040714');
  grad.addColorStop(1, '#0b1128');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 640, 400);

  // IDE Sidebar
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  ctx.fillRect(0, 0, 128, 400);
  ctx.fillStyle = '#22d3ee';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('EXPLORER', 16, 30);
  const files = ['src/', '  App.jsx', '  Hero3D.jsx', '  server.js', '  models/', '  routes/'];
  ctx.font = '12px monospace';
  files.forEach((f, i) => {
    ctx.fillStyle = i === 2 ? '#67e8f9' : '#94a3b8';
    ctx.fillText(f, 16, 60 + i * 22);
  });

  // Top tab bar
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(128, 0, 512, 32);
  ctx.fillStyle = '#a78bfa';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('HeroWorkspace.jsx', 148, 21);

  // Code lines
  const codeLines = [
    { text: 'import { Canvas } from "@react-three/fiber";', color: '#c4b5fd' },
    { text: 'import { Server, Database } from "./arch";', color: '#c4b5fd' },
    { text: '', color: '#fff' },
    { text: 'export async function deployStack() {', color: '#67e8f9' },
    { text: '  const api = await Express.listen(5000);', color: '#6ee7b7' },
    { text: '  const db  = await MongoDB.connect();', color: '#6ee7b7' },
    { text: '  return { ui: "React", status: "LIVE" };', color: '#fcd34d' },
    { text: '}', color: '#67e8f9' },
  ];
  ctx.font = '15px monospace';
  codeLines.forEach((line, i) => {
    ctx.fillStyle = '#475569';
    ctx.fillText(String(i + 1).padStart(2, ' '), 144, 68 + i * 28);
    ctx.fillStyle = line.color;
    ctx.fillText(line.text, 178, 68 + i * 28);
  });

  // Bottom terminal strip inside IDE
  ctx.fillStyle = 'rgba(34,211,238,0.08)';
  ctx.fillRect(128, 312, 512, 88);
  ctx.fillStyle = '#34d399';
  ctx.font = '13px monospace';
  ctx.fillText('✔ vite build succeeded in 1.1s  |  API: 200 OK', 148, 352);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMonitorTexture(variant) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#050816';
  ctx.fillRect(0, 0, 512, 320);

  ctx.strokeStyle = variant === 'frontend' ? '#22d3ee' : '#8b5cf6';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 504, 312);

  // Header
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(6, 6, 500, 34);
  ctx.fillStyle = variant === 'frontend' ? '#67e8f9' : '#c4b5fd';
  ctx.font = 'bold 14px monospace';
  ctx.fillText(
    variant === 'frontend' ? 'FRONTEND // UI PREVIEW' : 'BACKEND // API & LOGS',
    20,
    28
  );

  if (variant === 'frontend') {
    // Wireframe UI cards
    ctx.fillStyle = 'rgba(34,211,238,0.12)';
    ctx.fillRect(24, 58, 464, 72);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('EYOB MOLLA — FULL-STACK UI', 42, 92);
    ctx.fillStyle = '#67e8f9';
    ctx.font = '13px monospace';
    ctx.fillText('<React />  •  Tailwind CSS  •  Three.js', 42, 114);

    for (let c = 0; c < 3; c += 1) {
      ctx.fillStyle = 'rgba(139,92,246,0.16)';
      ctx.fillRect(24 + c * 160, 150, 144, 134);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(38 + c * 160, 168, 42, 8);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(38 + c * 160, 192, 110, 8);
      ctx.fillRect(38 + c * 160, 210, 90, 8);
    }
  } else {
    const logs = [
      { text: '$ node src/server.js', color: '#c4b5fd' },
      { text: '✔ MongoDB Atlas connected (Cluster0)', color: '#34d399' },
      { text: '✔ GET  /api/portfolio    200  14ms', color: '#67e8f9' },
      { text: '✔ POST /api/auth/login   200  28ms', color: '#67e8f9' },
      { text: '✔ POST /api/upload/image 201  Cloudinary', color: '#fcd34d' },
      { text: '✔ git branch: main  [clean]', color: '#a78bfa' },
    ];
    ctx.font = '15px monospace';
    logs.forEach((l, i) => {
      ctx.fillStyle = l.color;
      ctx.fillText(l.text, 24, 78 + i * 36);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function CenterpieceLaptop() {
  const screenTexture = useMemo(() => createLaptopScreenTexture(), []);
  const keys = useMemo(() => {
    const list = [];
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 11; c += 1) {
        list.push({
          id: `${r}-${c}`,
          x: -0.75 + c * 0.15,
          z: -0.34 + r * 0.13,
          color: (r + c) % 2 === 0 ? '#22d3ee' : '#8b5cf6',
        });
      }
    }
    return list;
  }, []);

  return (
    <group position={[0, -0.02, 0.48]} rotation={[0.14, -0.24, 0.02]} scale={1.18}>
      {/* Unibody brushed aluminum chassis */}
      <RoundedBox args={[1.94, 0.072, 1.24]} radius={0.028} smoothness={5} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#1e243b"
          metalness={0.92}
          roughness={0.18}
          clearcoat={0.55}
          clearcoatRoughness={0.18}
        />
      </RoundedBox>

      {/* Recessed keyboard well */}
      <mesh position={[0, 0.036, -0.14]}>
        <boxGeometry args={[1.72, 0.008, 0.62]} />
        <meshStandardMaterial color="#0b0f1d" metalness={0.5} roughness={0.5} />
      </mesh>

      {keys.map((k) => (
        <mesh key={k.id} position={[k.x, 0.044, k.z]}>
          <boxGeometry args={[0.115, 0.015, 0.09]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive={k.color}
            emissiveIntensity={0.62}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Precision glass trackpad */}
      <mesh position={[0, 0.039, 0.37]}>
        <boxGeometry args={[0.62, 0.008, 0.3]} />
        <meshPhysicalMaterial
          color="#252e47"
          metalness={0.65}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Thin hinged display lid */}
      <group position={[0, 0.036, -0.6]} rotation={[-0.26, 0, 0]}>
        <RoundedBox
          args={[1.94, 1.18, 0.036]}
          radius={0.018}
          smoothness={4}
          position={[0, 0.59, 0]}
          castShadow
        >
          <meshPhysicalMaterial
            color="#171c30"
            metalness={0.92}
            roughness={0.16}
            clearcoat={0.6}
          />
        </RoundedBox>

        {/* Camera dot */}
        <mesh position={[0, 1.14, 0.02]}>
          <sphereGeometry args={[0.014, 10, 10]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.8} />
        </mesh>

        {/* Emissive IDE Screen */}
        <mesh position={[0, 0.59, 0.021]}>
          <planeGeometry args={[1.8, 1.05]} />
          <meshStandardMaterial
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#ffffff"
            emissiveIntensity={0.9}
            roughness={0.14}
          />
        </mesh>
      </group>
    </group>
  );
}

function HolographicMonitor({ variant, position, rotation, floatSpeed = 1.5 }) {
  const texture = useMemo(() => createMonitorTexture(variant), [variant]);
  const borderColor = variant === 'frontend' ? '#22d3ee' : '#8b5cf6';

  return (
    <Float speed={floatSpeed} rotationIntensity={0.05} floatIntensity={0.14}>
      <group position={position} rotation={rotation}>
        {/* Outer glassmorphic frame */}
        <RoundedBox args={[1.76, 1.12, 0.048]} radius={0.03} smoothness={4} castShadow>
          <meshPhysicalMaterial
            color="#0e152b"
            metalness={0.65}
            roughness={0.12}
            clearcoat={0.9}
            transparent
            opacity={0.94}
          />
        </RoundedBox>
        {/* Rear holographic spine */}
        <mesh position={[0, 0, -0.035]}>
          <boxGeometry args={[0.45, 0.65, 0.03]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Display plane */}
        <mesh position={[0, 0, 0.027]}>
          <planeGeometry args={[1.62, 0.98]} />
          <meshStandardMaterial
            map={texture}
            emissiveMap={texture}
            emissive="#ffffff"
            emissiveIntensity={0.9}
            roughness={0.15}
          />
        </mesh>
        {/* Glowing neon accent rails */}
        <mesh position={[0, -0.57, 0]}>
          <boxGeometry args={[1.35, 0.018, 0.025]} />
          <meshStandardMaterial color={borderColor} emissive={borderColor} emissiveIntensity={1.3} />
        </mesh>
      </group>
    </Float>
  );
}

function ServerRack3D({ position }) {
  const ledRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ledRefs.current.forEach((mesh, i) => {
      if (mesh?.material) {
        mesh.material.emissiveIntensity = 0.5 + 0.9 * (0.5 + 0.5 * Math.sin(t * (2.5 + i * 0.9) + i));
      }
    });
  });

  return (
    <group position={position} rotation={[0, -0.35, 0]}>
      <RoundedBox args={[0.68, 1.35, 0.56]} radius={0.03} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#111629" metalness={0.85} roughness={0.28} />
      </RoundedBox>
      {[0.42, 0.14, -0.14, -0.42].map((y, idx) => (
        <group key={idx} position={[0, y, 0.285]}>
          <mesh>
            <boxGeometry args={[0.56, 0.18, 0.02]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh
            ref={(el) => {
              ledRefs.current[idx] = el;
            }}
            position={[-0.2, 0, 0.015]}
          >
            <sphereGeometry args={[0.024, 10, 10]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#22d3ee' : '#10b981'}
              emissive={idx % 2 === 0 ? '#22d3ee' : '#10b981'}
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function MechanicalGear3D({ position }) {
  const gearRef = useRef(null);
  useFrame((_state, delta) => {
    if (gearRef.current) gearRef.current.rotation.z -= delta * 0.65;
  });
  const teeth = useMemo(() => Array.from({ length: 8 }, (_, i) => (i * Math.PI * 2) / 8), []);

  return (
    <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.25}>
      <group ref={gearRef} position={position} scale={0.55}>
        <mesh>
          <torusGeometry args={[0.34, 0.09, 14, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.14, 24]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#7c3aed" emissiveIntensity={0.7} />
        </mesh>
        {teeth.map((a, idx) => (
          <mesh key={idx} position={[Math.cos(a) * 0.44, Math.sin(a) * 0.44, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.14, 0.12, 0.12]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function DatabaseCluster3D({ position }) {
  const dbRef = useRef(null);
  const pulseRef = useRef(null);

  useFrame((state, delta) => {
    if (dbRef.current) dbRef.current.rotation.y += delta * 0.28;
    if (pulseRef.current?.material) {
      pulseRef.current.material.emissiveIntensity =
        0.75 + 0.65 * Math.sin(state.clock.getElapsedTime() * 2.4);
    }
  });

  return (
    <group ref={dbRef} position={position}>
      {/* Central glowing data core */}
      <mesh ref={pulseRef}>
        <cylinderGeometry args={[0.18, 0.18, 0.78, 24]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.0} />
      </mesh>
      {[-0.28, 0, 0.28].map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.2, 36]} />
            <meshPhysicalMaterial
              color="#141c30"
              metalness={0.88}
              roughness={0.2}
              clearcoat={0.5}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.102, 0]}>
            <torusGeometry args={[0.41, 0.018, 12, 36]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ReactAtom3D({ position }) {
  const atomRef = useRef(null);
  useFrame((_state, delta) => {
    if (atomRef.current) atomRef.current.rotation.y += delta * 0.45;
  });

  return (
    <Float speed={2} rotationIntensity={0.25} floatIntensity={0.3}>
      <group ref={atomRef} position={position} scale={0.55}>
        <mesh>
          <sphereGeometry args={[0.13, 18, 18]} />
          <meshStandardMaterial color="#61DAFB" emissive="#22d3ee" emissiveIntensity={1.2} />
        </mesh>
        {[0, Math.PI / 3, -Math.PI / 3].map((rot, idx) => (
          <mesh key={idx} rotation={[Math.PI / 3, rot, 0]}>
            <torusGeometry args={[0.55, 0.022, 12, 48]} />
            <meshStandardMaterial color="#61DAFB" emissive="#22d3ee" emissiveIntensity={0.9} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function DataFlowNetwork() {
  const packetsRef = useRef([]);
  const paths = useMemo(
    () => [
      { start: new THREE.Vector3(-1.55, -0.42, -0.2), end: new THREE.Vector3(0, -0.05, 0.45), color: '#10b981' },
      { start: new THREE.Vector3(0, -0.05, 0.45), end: new THREE.Vector3(1.6, -0.35, -0.2), color: '#22d3ee' },
      { start: new THREE.Vector3(-1.35, 1.05, -0.85), end: new THREE.Vector3(1.35, 1.05, -0.85), color: '#a78bfa' },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    packetsRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = paths[i];
      const alpha = (t * (0.45 + i * 0.1) + i * 0.33) % 1;
      mesh.position.lerpVectors(p.start, p.end, alpha);
    });
  });

  return (
    <group>
      {paths.map((p, idx) => {
        const mid = new THREE.Vector3().addVectors(p.start, p.end).multiplyScalar(0.5);
        const len = p.start.distanceTo(p.end);
        const dir = new THREE.Vector3().subVectors(p.end, p.start).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        return (
          <group key={idx}>
            <mesh position={mid} quaternion={quat}>
              <cylinderGeometry args={[0.009, 0.009, len, 8]} />
              <meshBasicMaterial color={p.color} transparent opacity={0.35} />
            </mesh>
            <mesh
              ref={(el) => {
                packetsRef.current[idx] = el;
              }}
            >
              <sphereGeometry args={[0.048, 12, 12]} />
              <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={1.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function WorkstationPlatform() {
  const outerRingRef = useRef(null);
  useFrame((_state, delta) => {
    if (outerRingRef.current) outerRingRef.current.rotation.z += delta * 0.22;
  });

  return (
    <group position={[0, -0.96, -0.1]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[2.2, 2.45, 0.1, 64]} />
        <meshStandardMaterial color="#090d1b" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.055, 0]}>
        <torusGeometry args={[2.12, 0.02, 12, 72]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.1} />
      </mesh>
      <mesh ref={outerRingRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <torusGeometry args={[2.52, 0.015, 12, 72]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.95} />
      </mesh>
      {/* Subtle volumetric glow cone */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[1.95, 1.4, 1.5, 40, 1, true]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.04}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function WorkspaceScene({ pointer }) {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    const targetCamX = pointer.current.x * 0.42;
    const targetCamY = 0.5 + pointer.current.y * 0.24;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, delta * 3);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, delta * 3);
    state.camera.lookAt(0, 0.15, 0);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.current.x * 0.16,
        delta * 3
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]}>
      <Float speed={1.4} rotationIntensity={0.04} floatIntensity={0.1}>
        <CenterpieceLaptop />
      </Float>

      <HolographicMonitor
        variant="frontend"
        position={[-1.42, 1.02, -0.92]}
        rotation={[0.05, 0.34, 0]}
        floatSpeed={1.4}
      />
      <HolographicMonitor
        variant="backend"
        position={[1.42, 1.02, -0.92]}
        rotation={[0.05, -0.34, 0]}
        floatSpeed={1.75}
      />

      <ReactAtom3D position={[-2.05, 0.34, -0.1]} />
      <DatabaseCluster3D position={[-1.65, -0.45, -0.18]} />
      <ServerRack3D position={[1.72, -0.22, -0.22]} />
      <MechanicalGear3D position={[2.12, 0.6, -0.08]} />

      <DataFlowNetwork />
      <WorkstationPlatform />

      <ContactShadows position={[0, -0.9, 0]} opacity={0.6} scale={6} blur={2.4} far={2.5} />
    </group>
  );
}

export default function HeroScene3D({ name = 'Eyob Molla', role = 'Full-Stack Developer', location = 'Ethiopia' }) {
  const containerRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const inView = useInViewport(containerRef, '100px');

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    pointer.current = { x: nx, y: ny };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
      className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px]"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-cyan-500/25 blur-2xl"
      />

      <div className="relative rounded-3xl bg-gradient-to-br from-violet-500/45 via-[var(--border-subtle)] to-cyan-400/45 p-[1px] shadow-[0_0_50px_rgba(139,92,246,0.18)]">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--bg-surface)] backdrop-blur-xl">
          <div className="relative h-[340px] w-full sm:h-[380px]">
            <Canvas
              shadows
              dpr={[1, 1.75]}
              frameloop={inView ? 'always' : 'demand'}
              camera={{ position: [0, 0.5, 5.25], fov: 40 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <ambientLight intensity={0.6} />
              <directionalLight position={[4, 7, 5]} intensity={1.4} castShadow />
              <pointLight position={[-4, 2.5, 4]} intensity={2.0} color="#22d3ee" />
              <pointLight position={[4, 1.5, 3]} intensity={1.8} color="#8b5cf6" />

              {/* Procedural PBR reflections without external HDRI network calls */}
              <Environment resolution={128}>
                <Lightformer intensity={2} position={[0, 4, 2]} scale={[6, 2, 1]} color="#22d3ee" />
                <Lightformer intensity={1.6} position={[-4, 2, -2]} scale={[4, 4, 1]} color="#8b5cf6" />
                <Lightformer intensity={1.2} position={[4, 1, 2]} scale={[4, 4, 1]} color="#38bdf8" />
              </Environment>

              <WorkspaceScene pointer={pointer} />
            </Canvas>
          </div>

          <div className="mx-4 mb-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-cyan-300">{name}</span>
              <span className="text-violet-300">{location}</span>
            </div>
            <p className="mt-1 text-[11px] text-zinc-400">{role} • MERN & 3D Web</p>
          </div>
        </div>
      </div>
    </div>
  );
}
