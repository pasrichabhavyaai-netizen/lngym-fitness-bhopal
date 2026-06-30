'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Counter } from '@/components/ui/Counter';
import { RevealText, RevealLines } from '@/components/animations/RevealText';
import { Parallax } from '@/components/animations/Parallax';
import { MouseParallaxImage } from '@/components/animations/MouseParallaxImage';
import { SectionLine } from '@/components/animations/SectionLine';
import site from '@/content/site.json';

export function Identity() {
  const reduce = useReducedMotion();
  return (
    <section id="identity" className="relative bg-obsidian py-20 md:py-32 lg:py-44">
      <div className="container-tight grid grid-cols-12 gap-y-14 lg:gap-x-12">
        {/* Text column */}
        <div className="col-span-12 lg:col-span-7">
          <SectionLine label="The Room" />

          <RevealText
            as="h2"
            className="display mt-7 text-display-lg text-ivory text-balance"
            stagger={0.05}
          >
            A quiet room for loud work.
          </RevealText>

          <RevealLines delay={0.25}>
            <p className="mt-8 max-w-prose-tight text-base leading-relaxed text-ash sm:mt-10 sm:text-lg">
              We built LN to be the gym we wanted to train in. A coach on the floor at every hour. A programme on every screen. Room to think between sets.
            </p>
            <p className="mt-5 max-w-prose-tight text-base leading-relaxed text-ash sm:text-lg">
              No mirrors-and-music spectacle. No vanity machines. Strength, conditioning, and the patience to coach beginners and competitors at the same bar.
            </p>
          </RevealLines>

          <RevealLines delay={0.4} className="mt-10 sm:mt-12">
            <div className="border-t border-graphite pt-7">
              <p className="display-italic text-xl text-gold sm:text-2xl">— a note from the founder</p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-ash sm:text-xs">
                {`{{FOUNDER_NAME_PLACEHOLDER}} · {{FOUNDER_ROLE_PLACEHOLDER}}`}
              </p>
            </div>
          </RevealLines>
        </div>

        {/* Image column — portrait shifts subtly with the cursor */}
        <div className="col-span-12 lg:col-span-5">
          <Parallax speed={-0.1}>
            <div className="relative">
              <motion.div
                initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
                whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.3, ease: [0.7, 0, 0.16, 1] }}
              >
                <MouseParallaxImage
                  src={site.imagery.identity}
                  alt="A coach on the floor at LN Gym"
                  aspect="aspect-[3/4]"
                  grayscale
                  strength={10}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </motion.div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/5"
              />
            </div>
          </Parallax>

          <div className="mt-5 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-ash sm:mt-7">
            <span>Saket Nagar</span>
            <span className="hidden sm:inline">23.21° N · 77.44° E</span>
            <span className="sm:hidden">Bhopal</span>
          </div>
        </div>

        {/* Stats strip */}
        <div className="col-span-12 mt-6 grid grid-cols-2 gap-px overflow-hidden border border-graphite bg-graphite md:grid-cols-4">
          {site.stats.map((s) => (
            <div
              key={s.label}
              className="bg-obsidian px-5 py-8 transition-colors duration-500 hover:bg-charcoal sm:px-6 sm:py-10"
            >
              <div className="impact text-3xl text-gold sm:text-4xl md:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2.5 text-[10px] uppercase tracking-[0.26em] text-ash sm:mt-3 sm:text-[11px] sm:tracking-[0.28em]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
