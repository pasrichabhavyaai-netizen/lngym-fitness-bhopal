'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle } from '@phosphor-icons/react';
import { RevealText } from '@/components/animations/RevealText';
import { IntensityMeter } from '@/components/ui/IntensityMeter';
import { GoldButton } from '@/components/ui/GoldButton';
import { MagneticButton } from '@/components/ui/MagneticButton';
import programs from '@/content/programs.json';

type Program = (typeof programs)[number];
export type { Program };

export function ProgramRow({ p, idx }: { p: Program; idx: number }) {
  const reduce = useReducedMotion();
  const reverse = idx % 2 === 1;

  return (
    <section
      id={p.id}
      className="border-t border-graphite py-24 first:border-t-0 md:py-32 lg:py-40"
    >
      <div className="container-tight">
        <div className="grid grid-cols-12 items-center gap-y-12 lg:gap-x-12">
          {/* Image */}
          <div
            className={[
              'col-span-12 lg:col-span-7',
              reverse ? 'lg:order-2 lg:col-start-6' : '',
            ].join(' ')}
          >
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[5/4]">
              <motion.div
                initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
                whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.3, ease: [0.7, 0, 0.16, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <div aria-hidden className="absolute inset-0 ring-1 ring-inset ring-ivory/5" />
              <span className="impact absolute left-5 top-5 bg-obsidian/80 px-3 py-1.5 text-xs text-gold backdrop-blur-sm">
                {p.number}
              </span>
            </div>
          </div>

          {/* Copy */}
          <div
            className={[
              'col-span-12 lg:col-span-5',
              reverse ? 'lg:order-1 lg:col-start-1 lg:row-start-1' : '',
            ].join(' ')}
          >
            <div className="flex items-center gap-4">
              <span className="gold-line" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
                {p.subtitle}
              </span>
            </div>

            <RevealText
              as="h2"
              className="display mt-8 text-display-lg text-ivory text-balance"
              stagger={0.05}
            >
              {p.title}
            </RevealText>

            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-ash">Duration</p>
                <p className="impact mt-1 text-xl text-ivory">{p.duration}</p>
              </div>
              <IntensityMeter value={p.intensity} />
            </div>

            <p className="mt-8 max-w-prose-tight text-base leading-relaxed text-ash">
              {p.summary}
            </p>

            <ul className="mt-8 space-y-3">
              {p.bullets.map((b, i) => (
                <motion.li
                  key={b}
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-3 text-base text-ivory/85"
                >
                  <CheckCircle size={18} weight="light" className="mt-0.5 shrink-0 text-gold" />
                  <span>{b}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-10">
              <MagneticButton strength={0.25}>
                <GoldButton href={`/contact?program=${p.id}`} variant="outline">
                  Enquire
                </GoldButton>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
