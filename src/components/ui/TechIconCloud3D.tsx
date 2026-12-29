import React, { useEffect, useMemo, useRef, useState } from 'react';

interface TechNode {
  id: string;
  label: string;
  renderIcon: () => React.ReactNode;
}

const TECH_NODES: TechNode[] = [
  {
    id: 'ts',
    label: 'TypeScript',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <rect x="3" y="3" width="34" height="34" rx="5" fill="#3178C6" />
        <text x="20" y="29" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800" fontFamily="sans-serif">
          TS
        </text>
      </svg>
    ),
  },
  {
    id: 'js',
    label: 'JavaScript',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <rect x="3" y="3" width="34" height="34" rx="5" fill="#F7DF1E" />
        <text x="23" y="30" textAnchor="middle" fill="#111" fontSize="16" fontWeight="800" fontFamily="sans-serif">
          JS
        </text>
      </svg>
    ),
  },
  {
    id: 'react',
    label: 'React 19',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-10 w-10">
        <circle cx="20" cy="20" r="3.4" fill="#61DAFB" />
        <ellipse cx="20" cy="20" rx="15" ry="5.8" stroke="#61DAFB" strokeWidth="1.8" fill="none" />
        <ellipse
          cx="20"
          cy="20"
          rx="15"
          ry="5.8"
          transform="rotate(60 20 20)"
          stroke="#61DAFB"
          strokeWidth="1.8"
          fill="none"
        />
        <ellipse
          cx="20"
          cy="20"
          rx="15"
          ry="5.8"
          transform="rotate(120 20 20)"
          stroke="#61DAFB"
          strokeWidth="1.8"
          fill="none"
        />
      </svg>
    ),
  },
  {
    id: 'python',
    label: 'Python',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-10 w-10">
        <path
          d="M20 5c-6.5 0-6.1 2.8-6.1 2.8v3h6.2v1H11.5S7 11.3 7 18.2c0 6.9 4 6.7 4 6.7h2.4v-3.2s-.1-4 3.9-4h6.5s3.7.1 3.7-3.6V8.6S28 5 20 5zm-3.4 2.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          fill="#3776AB"
        />
        <path
          d="M20 35c6.5 0 6.1-2.8 6.1-2.8v-3h-6.2v-1h8.6s4.5.5 4.5-6.4c0-6.9-4-6.7-4-6.7h-2.4v3.2s.1 4-3.9 4h-6.5s-3.7-.1-3.7 3.6v5.5S12 35 20 35zm3.4-2.1a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    id: 'cpp',
    label: 'C++ (565+ LC)',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <polygon points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5" fill="#00599C" />
        <text x="20" y="25" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800" fontFamily="sans-serif">
          C++
        </text>
      </svg>
    ),
  },
  {
    id: 'docker',
    label: 'Docker',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-10 w-10">
        <rect x="8" y="16" width="4" height="4" fill="#2496ED" />
        <rect x="13" y="16" width="4" height="4" fill="#2496ED" />
        <rect x="18" y="16" width="4" height="4" fill="#2496ED" />
        <rect x="23" y="16" width="4" height="4" fill="#2496ED" />
        <rect x="13" y="11" width="4" height="4" fill="#2496ED" />
        <rect x="18" y="11" width="4" height="4" fill="#2496ED" />
        <rect x="18" y="6" width="4" height="4" fill="#2496ED" />
        <path d="M5 22h28c-.6 6.5-5.6 10-13.5 10C11.5 32 6 27.5 5 22z" fill="#2496ED" />
      </svg>
    ),
  },
  {
    id: 'node',
    label: 'Node.js',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" stroke="#5FA04E" strokeWidth="3" fill="#182218" />
        <text x="20" y="24" textAnchor="middle" fill="#68A063" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          JS
        </text>
      </svg>
    ),
  },
  {
    id: 'express',
    label: 'Express.js',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <text x="20" y="26" textAnchor="middle" fill="#A1A1AA" fontSize="19" fontWeight="300" fontFamily="sans-serif">
          ex
        </text>
      </svg>
    ),
  },
  {
    id: 'html',
    label: 'HTML5',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <polygon points="7,5 33,5 30.5,32 20,35 9.5,32" fill="#E34F26" />
        <text x="20" y="26" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800" fontFamily="sans-serif">
          5
        </text>
      </svg>
    ),
  },
  {
    id: 'css',
    label: 'CSS3',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <polygon points="7,5 33,5 30.5,32 20,35 9.5,32" fill="#1572B6" />
        <text x="20" y="26" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800" fontFamily="sans-serif">
          3
        </text>
      </svg>
    ),
  },
  {
    id: 'mongo',
    label: 'MongoDB',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <path d="M20 4c4 6 8 11 8 18 0 6.5-4.5 10.5-8 14-3.5-3.5-8-7.5-8-14 0-7 4-12 8-18z" fill="#47A248" />
        <rect x="19.2" y="16" width="1.6" height="19" fill="#B8C4B8" />
      </svg>
    ),
  },
  {
    id: 'pg',
    label: 'PostgreSQL + pgvector',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <circle cx="20" cy="18" r="10" stroke="#336791" strokeWidth="3" fill="none" />
        <path d="M13 24c0 6 4 10 7 10s7-4 7-10" stroke="#336791" strokeWidth="2.5" fill="none" />
        <circle cx="16.5" cy="17" r="1.5" fill="#70A9DF" />
        <circle cx="23.5" cy="17" r="1.5" fill="#70A9DF" />
      </svg>
    ),
  },
  {
    id: 'git',
    label: 'Git',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <rect x="10" y="10" width="20" height="20" rx="3" transform="rotate(45 20 20)" fill="#F05032" />
        <circle cx="20" cy="15" r="2.2" fill="#fff" />
        <circle cx="20" cy="25" r="2.2" fill="#fff" />
        <circle cx="25" cy="20" r="2.2" fill="#fff" />
        <path d="M20 15v10M20 15l5 5" stroke="#fff" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <circle cx="20" cy="20" r="14" fill="#2b3137" />
        <path
          d="M20 10c-5.5 0-10 4.5-10 10 0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0030 20c0-5.5-4.5-10-10-10z"
          fill="#E2E8F0"
        />
      </svg>
    ),
  },
  {
    id: 'fastapi',
    label: 'FastAPI',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <circle cx="20" cy="20" r="14" fill="#009688" />
        <path d="M22 9l-8 13h6l-2 9 8-13h-6l2-9z" fill="#fff" />
      </svg>
    ),
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <path
          d="M20 11c-4.5 0-7.3 2.2-8.5 6.7 1.7-2.2 3.7-3.1 5.9-2.5 1.3.3 2.2 1.2 3.2 2.2 1.7 1.7 3.6 3.6 7.9 3.6 4.5 0 7.3-2.2 8.5-6.7-1.7 2.2-3.7 3.1-5.9 2.5-1.3-.3-2.2-1.2-3.2-2.2-1.7-1.7-3.6-3.6-7.9-3.6zM11.5 21c-4.5 0-7.3 2.2-8.5 6.7 1.7-2.2 3.7-3.1 5.9-2.5 1.3.3 2.2 1.2 3.2 2.2 1.7 1.7 3.6 3.6 7.9 3.6 4.5 0 7.3-2.2 8.5-6.7-1.7 2.2-3.7 3.1-5.9 2.5-1.3-.3-2.2-1.2-3.2-2.2-1.7-1.7-3.6-3.6-7.9-3.6z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    id: 'firebase',
    label: 'Firebase',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <path d="M9 30L13.5 8l5.5 10.5L9 30z" fill="#FFA000" />
        <path d="M9 30l18-17 4 17-11 6-11-6z" fill="#FFCA28" />
        <path d="M9 30l10-11.5L23 14l4-1-18 17z" fill="#F57C00" />
      </svg>
    ),
  },
  {
    id: 'cloudflare',
    label: 'Cloudflare Workers',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <path d="M27.5 28H10.8a5.3 5.3 0 01-.5-10.5A7.5 7.5 0 0125 16a5.5 5.5 0 012.5 12z" fill="#F38020" />
      </svg>
    ),
  },
  {
    id: 'rag',
    label: 'Gemini + RAG',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <path d="M20 5c1 8 6 13 15 15-9 2-14 7-15 15-1-8-6-13-15-15 9-2 14-7 15-15z" fill="#A8E524" />
      </svg>
    ),
  },
  {
    id: 'vite',
    label: 'Vite',
    renderIcon: () => (
      <svg viewBox="0 0 40 40" className="h-9 w-9">
        <path d="M35 8L20.5 34 6 8l14.5 3.2L35 8z" fill="#646CFF" />
        <path d="M26 6l-9.5 1.8-.5 9.8 3.6-1-1 7.2 7.4-11.2-3.8.7L26 6z" fill="#FFD62E" />
      </svg>
    ),
  },
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/** 60fps Interactive 3D Fibonacci-Sphere Colored Tech Icon Cloud matching anish7.me. */
export function TechIconCloud3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const velRef = useRef({ vx: 0.0042, vy: 0.0068 });
  const rotRef = useRef({ rx: 0.25, ry: 0.1 });
  const hoveredRef = useRef<string | null>(null);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const basePoints = useMemo<Vec3[]>(() => {
    const n = TECH_NODES.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return TECH_NODES.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      };
    });
  }, []);

  useEffect(() => {
    let raf = 0;

    const tick = () => {
      const box = containerRef.current;
      if (box) {
        const w = box.clientWidth;
        const h = box.clientHeight;
        const radius = Math.min(w, h) * 0.38;

        const speedMul = hoveredRef.current ? 0.22 : 1;
        rotRef.current.rx += velRef.current.vx * speedMul;
        rotRef.current.ry += velRef.current.vy * speedMul;

        const cosX = Math.cos(rotRef.current.rx);
        const sinX = Math.sin(rotRef.current.rx);
        const cosY = Math.cos(rotRef.current.ry);
        const sinY = Math.sin(rotRef.current.ry);

        basePoints.forEach((p, idx) => {
          const el = itemRefs.current[idx];
          if (!el) return;

          // Rotate around Y then X
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;

          const depth = (z2 + 1.35) / 2.35; // ~0.15 (back) to 1.0 (front)
          const scale = 0.58 + depth * 0.62;
          const opacity = Math.max(0.18, Math.min(1, 0.22 + depth * 0.85));
          const px = x1 * radius;
          const py = y2 * radius;

          el.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(2);
          el.style.zIndex = String(Math.round(depth * 100));
        });
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [basePoints]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    velRef.current.vy = nx * 0.028;
    velRef.current.vx = -ny * 0.028;
  };

  const handlePointerLeave = () => {
    velRef.current = { vx: 0.0042, vy: 0.0068 };
    hoveredRef.current = null;
    setHoveredLabel(null);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none"
    >
      {TECH_NODES.map((node, idx) => (
        <div
          key={node.id}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          onMouseEnter={() => {
            hoveredRef.current = node.id;
            setHoveredLabel(node.label);
          }}
          onMouseLeave={() => {
            hoveredRef.current = null;
            setHoveredLabel(null);
          }}
          className="absolute flex cursor-pointer items-center justify-center transition-filter duration-150 hover:drop-shadow-[0_0_12px_rgba(168,229,36,0.75)]"
          title={node.label}
        >
          {node.renderIcon()}
        </div>
      ))}

      {hoveredLabel && (
        <div className="pointer-events-none absolute bottom-2 z-[120] rounded-full border border-[#A8E524]/45 bg-[#0E100F]/90 px-3 py-1 font-mono-display text-[11px] text-[#A8E524] backdrop-blur-md">
          {hoveredLabel}
        </div>
      )}
    </div>
  );
}
