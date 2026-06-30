'use client';

import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';

// Brushed-gold SVG dumbbell. Always-visible by design — no WebGL,
// no Three.js, no dynamic-import race. Slow CSS-driven rotation with
// subtle pointer-parallax tilt. Identical render across browsers and
// preview environments.
export function DumbbellScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 24, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 80, damping: 24, mass: 0.6 });
  const tiltX = useTransform(sy, [-1, 1], [6, -6]);
  const tiltY = useTransform(sx, [-1, 1], [-8, 8]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set(-((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [px, py, reduce]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ perspective: 1400 }}
    >
      {/* Ambient gold halo */}
      <div
        aria-hidden
        className="absolute h-[520px] w-[520px] rounded-full opacity-25 blur-3xl sm:h-[640px] sm:w-[640px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(229,197,122,0.45) 0%, rgba(201,169,97,0.25) 35%, rgba(139,116,56,0) 70%)',
        }}
      />

      <motion.div
        style={{ rotateX: reduce ? 0 : tiltX, rotateY: reduce ? 0 : tiltY }}
        className="relative will-change-transform"
      >
        <motion.div
          animate={reduce ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
          className="relative"
        >
          <DumbbellSvg />
        </motion.div>
      </motion.div>
    </div>
  );
}

function DumbbellSvg() {
  return (
    <svg
      viewBox="0 0 720 320"
      className="block h-auto w-[min(82vw,640px)] sm:w-[min(70vw,720px)]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Brushed-gold radial for plates */}
        <radialGradient id="plate-gold" cx="32%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#F5E2A8" />
          <stop offset="25%" stopColor="#E5C57A" />
          <stop offset="55%" stopColor="#C9A961" />
          <stop offset="80%" stopColor="#8B7438" />
          <stop offset="100%" stopColor="#5A4A22" />
        </radialGradient>

        {/* Inner plate highlight */}
        <radialGradient id="plate-inner" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#FBEFC6" />
          <stop offset="40%" stopColor="#E5C57A" />
          <stop offset="100%" stopColor="#8B7438" />
        </radialGradient>

        {/* Bar gradient — left-to-right brushed metal */}
        <linearGradient id="bar-gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8B7438" />
          <stop offset="20%" stopColor="#C9A961" />
          <stop offset="50%" stopColor="#F0D88C" />
          <stop offset="80%" stopColor="#C9A961" />
          <stop offset="100%" stopColor="#5A4A22" />
        </linearGradient>

        {/* Collar gradient */}
        <linearGradient id="collar-gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8B7438" />
          <stop offset="50%" stopColor="#C9A961" />
          <stop offset="100%" stopColor="#5A4A22" />
        </linearGradient>

        {/* Knurled grip pattern */}
        <pattern id="knurl" patternUnits="userSpaceOnUse" width="4" height="8">
          <rect width="4" height="8" fill="#2a2218" />
          <line x1="0" y1="0" x2="4" y2="8" stroke="#3a3025" strokeWidth="0.6" />
          <line x1="4" y1="0" x2="0" y2="8" stroke="#1a140d" strokeWidth="0.6" />
        </pattern>

        {/* Subtle inner shadow ring on plates */}
        <filter id="plate-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>

        {/* Specular highlight on plate edges */}
        <linearGradient id="plate-edge" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FBEFC6" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#C9A961" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#5A4A22" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Bar (behind plates) */}
      <rect x="140" y="148" width="440" height="24" rx="4" fill="url(#bar-gold)" />
      <rect x="140" y="148" width="440" height="4" rx="2" fill="#FBEFC6" opacity="0.55" />
      <rect x="140" y="167" width="440" height="3" rx="1.5" fill="#3a2c12" opacity="0.6" />

      {/* Knurled center grip */}
      <rect x="290" y="142" width="140" height="36" rx="2" fill="url(#knurl)" />
      <rect x="290" y="142" width="140" height="36" rx="2" fill="none" stroke="#5a4a22" strokeWidth="1" />

      {/* LEFT collar */}
      <rect x="160" y="130" width="14" height="60" rx="1.5" fill="url(#collar-gold)" />
      {/* LEFT outer plate */}
      <g>
        <ellipse cx="120" cy="160" rx="46" ry="116" fill="url(#plate-gold)" />
        <ellipse cx="120" cy="160" rx="46" ry="116" fill="none" stroke="url(#plate-edge)" strokeWidth="2" />
        <ellipse cx="108" cy="135" rx="18" ry="42" fill="#FBEFC6" opacity="0.32" />
        <ellipse cx="120" cy="160" rx="14" ry="42" fill="#1a140d" opacity="0.55" />
      </g>
      {/* LEFT inner plate (slightly smaller) */}
      <g>
        <ellipse cx="76" cy="160" rx="34" ry="92" fill="url(#plate-inner)" />
        <ellipse cx="76" cy="160" rx="34" ry="92" fill="none" stroke="url(#plate-edge)" strokeWidth="1.5" />
        <ellipse cx="68" cy="140" rx="12" ry="32" fill="#FBEFC6" opacity="0.28" />
      </g>

      {/* RIGHT collar */}
      <rect x="546" y="130" width="14" height="60" rx="1.5" fill="url(#collar-gold)" />
      {/* RIGHT outer plate */}
      <g>
        <ellipse cx="600" cy="160" rx="46" ry="116" fill="url(#plate-gold)" />
        <ellipse cx="600" cy="160" rx="46" ry="116" fill="none" stroke="url(#plate-edge)" strokeWidth="2" />
        <ellipse cx="588" cy="135" rx="18" ry="42" fill="#FBEFC6" opacity="0.32" />
        <ellipse cx="600" cy="160" rx="14" ry="42" fill="#1a140d" opacity="0.55" />
      </g>
      {/* RIGHT inner plate */}
      <g>
        <ellipse cx="644" cy="160" rx="34" ry="92" fill="url(#plate-inner)" />
        <ellipse cx="644" cy="160" rx="34" ry="92" fill="none" stroke="url(#plate-edge)" strokeWidth="1.5" />
        <ellipse cx="636" cy="140" rx="12" ry="32" fill="#FBEFC6" opacity="0.28" />
      </g>

      {/* Brand monogram on outer plates */}
      <text
        x="120"
        y="172"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="22"
        fontWeight="300"
        fill="#3a2c12"
        opacity="0.7"
      >
        LN
      </text>
      <text
        x="600"
        y="172"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="22"
        fontWeight="300"
        fill="#3a2c12"
        opacity="0.7"
      >
        LN
      </text>
    </svg>
  );
}
