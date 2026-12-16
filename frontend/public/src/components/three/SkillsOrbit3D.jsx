import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import TechIcon from '../skills/TechIcon.jsx';
import { useInViewport } from '../../hooks/useInViewport.js';

const BRAND_META = {
  react: {
    color: '#61DAFB',
    summary: 'Component architecture, custom hooks, Suspense, and interactive SPA state.',
  },
  html5: {
    color: '#E34F26',
    summary: 'Semantic markup, accessible landmarks, SEO metadata, and clean document structure.',
  },
  css3: {
    color: '#38BDF8',
    summary: 'Responsive Grid/Flexbox layouts, CSS variables, keyframe motion, and theming.',
  },
  javascript: {
    color: '#F7DF1E',
    summary: 'ES6+ async/await, DOM APIs, modular architecture, and client/server logic.',
  },
  tailwind: {
    color: '#38BDF8',
    summary: 'Utility-first design systems, dark/light themes, and rapid responsive UI.',
  },
  nodejs: {
    color: '#339933',
    summary: 'Event-driven backend services, streams, file handling, and Express servers.',
  },
  express: {
    color: '#A78BFA',
    summary: 'RESTful routing, JWT auth middleware, rate limiting, and error handling.',
  },
  rest: {
    color: '#C084FC',
    summary: 'Clean resource endpoints, status semantics, validation, and JSON contracts.',
  },
  mongodb: {
    color: '#47A248',
    summary: 'Mongoose schemas, indexing, aggregation pipelines, and Atlas cloud clusters.',
  },
  mysql: {
    color: '#4479A1',
    summary: 'Relational schema design, joins, constraints, and structured SQL queries.',
  },
  git: {
    color: '#F05032',
    summary: 'Feature branching, rebasing, clean commit history, and collaborative workflows.',
  },
  github: {
    color: '#E2E8F0',
    summary: 'Pull requests, issue tracking, repository management, and CI/CD workflows.',
  },
  docker: {
    color: '#2496ED',
    summary: 'Containerized development environments, Dockerfiles, and service isolation.',
  },
  linux: {
    color: '#FCC624',
    summary: 'Shell scripting, process management, permissions, and server deployment.',
  },
  vscode: {
    color: '#007ACC',
    summary: 'Debugging configurations, workspace tooling, and productivity extensions.',
  },
};

const CATEGORY_COLORS = {
  cyan: '#22d3ee',
  violet: '#a78bfa',
  indigo: '#818cf8',
  blue: '#60a5fa',
};

function buildOrbitNodes(categories = []) {
  const flat = [];
  categories.forEach((cat) => {
    const catColor = CATEGORY_COLORS[cat.accent] || '#22d3ee';
    (cat.skills || []).forEach((skill) => {
      const key = (skill.iconKey || skill.id || '').toLowerCase();
      const brand = BRAND_META[key] || {
        color: catColor,
        summary: `Applied in ${cat.title} engineering workflows and full-stack builds.`,
      };
      flat.push({
        id: skill.id || `${cat.id}-${skill.name}`,
        name: skill.name,
        iconKey: skill.iconKey || key,
        proficiency: skill.proficiency || '',
        categoryId: cat.id,
        categoryTitle: cat.title,
        categoryColor: catColor,
        brandColor: brand.color,
        summary: brand.summary,
      });
    });
  });

  if (flat.length === 0) return [];

  const radius = 2.45;
  return flat.map((item, i) => {
    const phi = Math.acos(-1 + (2 * i + 1) / flat.length);
    const theta = Math.sqrt(flat.length * Math.PI) * phi;
    return {
      ...item,
      position: [
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi),
      ],
    };
  });
}

function OrbitScene({ nodes, activeCategory, hoveredId, onHoverTech, isPaused }) {
  const groupRef = useRef(null);

  useFrame((_state, delta) => {
    if (groupRef.current && !isPaused) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core holographic icosahedron */}
      <mesh>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial color="#6366f1" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Color-coded orbital rings by stack */}
      <mesh rotation={[Math.PI / 3, 0.25, 0]}>
        <torusGeometry args={[2.45, 0.014, 12, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 3.2, -0.35, 0.4]}>
        <torusGeometry args={[2.45, 0.014, 12, 96]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.32} />
      </mesh>
      <mesh rotation={[Math.PI / 6, 0.8, -0.3]}>
        <torusGeometry args={[2.45, 0.012, 12, 96]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.26} />
      </mesh>

      {nodes.map((tech) => {
        const isFilteredOut = activeCategory !== 'all' && tech.categoryId !== activeCategory;
        const isHovered = hoveredId === tech.id;

        return (
          <group key={tech.id} position={tech.position}>
            <mesh scale={isHovered ? 1.45 : 1}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial
                color={tech.brandColor}
                emissive={tech.brandColor}
                emissiveIntensity={isHovered ? 1.4 : isFilteredOut ? 0.15 : 0.75}
                transparent
                opacity={isFilteredOut ? 0.25 : 1}
              />
            </mesh>
            <Html center distanceFactor={8.2}>
              <button
                type="button"
                data-preserve-dark="true"
                onMouseEnter={() => onHoverTech(tech)}
                onMouseLeave={() => onHoverTech(null)}
                onFocus={() => onHoverTech(tech)}
                onClick={() => onHoverTech(tech)}
                style={{
                  borderColor: isHovered ? tech.brandColor : `${tech.categoryColor}55`,
                  boxShadow: isHovered ? `0 0 18px ${tech.brandColor}55` : undefined,
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border bg-[#070812]/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md transition-all duration-200 ${
                  isFilteredOut
                    ? 'scale-90 opacity-25'
                    : isHovered
                      ? 'scale-110 opacity-100'
                      : 'opacity-95 hover:scale-105'
                }`}
              >
                <span style={{ color: tech.brandColor }} className="flex items-center">
                  <TechIcon iconKey={tech.iconKey} className="h-3.5 w-3.5" />
                </span>
                <span>{tech.name}</span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function SkillsOrbit3D({ categories = [] }) {
  const containerRef = useRef(null);
  const inView = useInViewport(containerRef, '120px');
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredTech, setHoveredTech] = useState(null);

  const nodes = useMemo(() => buildOrbitNodes(categories), [categories]);

  return (
    <div ref={containerRef} className="relative space-y-6">
      {/* Structured classification filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
              activeCategory === 'all'
                ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                : 'border-white/15 bg-white/[0.04] text-zinc-300 hover:border-white/30'
            }`}
          >
            All Stacks ({nodes.length})
          </button>
          {categories.map((cat) => {
            const catColor = CATEGORY_COLORS[cat.accent] || '#22d3ee';
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  borderColor: isSelected ? catColor : undefined,
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  isSelected
                    ? 'bg-white/10 text-white'
                    : 'border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/30'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: catColor }}
                />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] text-zinc-400">
          Drag to rotate · Hover node for details
        </span>
      </div>

      {/* Organized 2-column layout: 3D Sphere + Structured Inspector Sidebar */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="h-[420px] w-full sm:h-[480px] lg:col-span-8">
          <Canvas
            dpr={[1, 1.5]}
            frameloop={inView ? 'always' : 'demand'}
            camera={{ position: [0, 0, 6.5], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.9} />
            <pointLight position={[5, 5, 5]} intensity={1.6} color="#22d3ee" />
            <pointLight position={[-5, -4, 4]} intensity={1.2} color="#8b5cf6" />
            <OrbitScene
              nodes={nodes}
              activeCategory={activeCategory}
              hoveredId={hoveredTech?.id || null}
              onHoverTech={setHoveredTech}
              isPaused={Boolean(hoveredTech)}
            />
            <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.65} />
          </Canvas>
        </div>

        <aside className="flex flex-col gap-4 lg:col-span-4">
          {/* Skill Inspector */}
          <div className="rounded-2xl border border-white/10 bg-[#070812]/90 p-5 backdrop-blur-xl">
            <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-cyan-300 uppercase">
              Skill Inspector
            </p>
            {hoveredTech ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-white/[0.04]"
                    style={{
                      borderColor: `${hoveredTech.brandColor}66`,
                      color: hoveredTech.brandColor,
                    }}
                  >
                    <TechIcon iconKey={hoveredTech.iconKey} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {hoveredTech.name}
                    </h3>
                    <span
                      className="font-mono text-[11px]"
                      style={{ color: hoveredTech.categoryColor }}
                    >
                      {hoveredTech.categoryTitle}
                    </span>
                  </div>
                </div>
                {hoveredTech.proficiency && (
                  <span className="inline-block rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    {hoveredTech.proficiency}
                  </span>
                )}
                <p className="text-xs leading-relaxed text-zinc-300">{hoveredTech.summary}</p>
              </div>
            ) : (
              <p className="text-xs leading-relaxed text-zinc-400">
                Hover or focus any technology badge in the 3D sphere to inspect its role and stack classification. Auto-rotation pauses on hover.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
