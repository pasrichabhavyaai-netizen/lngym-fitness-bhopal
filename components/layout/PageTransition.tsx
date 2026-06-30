'use client';

import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';

// Quiet route transition — no AnimatePresence wrapping the whole tree
// (that pattern remounts the canvas tree and breaks R3F's frameloop in dev).
// A single fade-in keyed on pathname is enough to feel intentional.
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
