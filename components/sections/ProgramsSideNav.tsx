'use client';

import { useEffect, useState } from 'react';
import programs from '@/content/programs.json';

export function ProgramsSideNav() {
  const [active, setActive] = useState(programs[0].id);

  useEffect(() => {
    const sections = programs
      .map((p) => document.getElementById(p.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Programs navigation"
      className="pointer-events-none fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
    >
      <ul className="pointer-events-auto flex flex-col gap-5">
        {programs.map((p) => {
          const isActive = p.id === active;
          return (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="group flex items-center gap-3"
                aria-current={isActive ? 'true' : undefined}
              >
                <span
                  className={[
                    'h-px transition-all duration-500 ease-reveal',
                    isActive ? 'w-12 bg-gold' : 'w-6 bg-ash/60 group-hover:bg-ivory',
                  ].join(' ')}
                />
                <span
                  className={[
                    'text-[10px] uppercase tracking-[0.28em] transition-colors duration-500',
                    isActive ? 'text-gold' : 'text-ash group-hover:text-ivory',
                  ].join(' ')}
                >
                  {p.number} {p.title}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
