'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import programs from '@/content/programs.json';
import { RevealText } from '@/components/animations/RevealText';
import { SectionLine } from '@/components/animations/SectionLine';
import { TiltCard } from '@/components/ui/TiltCard';

export function ProgramsPreview() {
  return (
    <section className="relative border-y border-graphite bg-charcoal py-20 md:py-32 lg:py-44">
      <div className="container-tight">
        <div className="grid grid-cols-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <SectionLine label="Programs" />
            <RevealText
              as="h2"
              className="display mt-7 text-display-lg text-ivory text-balance"
              stagger={0.05}
            >
              Four ways to train. All programmed.
            </RevealText>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <Link
              href="/programs"
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-bright sm:text-[12px] sm:tracking-[0.24em]"
            >
              View all programs
              <ArrowUpRight
                size={14}
                weight="bold"
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-12 sm:mt-16 lg:mt-20">
        <div className="container-tight">
          <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-6 scrollbar-hide sm:gap-5 lg:gap-6 lg:px-0">
            {programs.map((p, i) => (
              <ProgramCard key={p.id} program={p} index={i} />
            ))}
            <div aria-hidden className="shrink-0 lg:hidden" style={{ width: '8vw' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProgramCard({
  program,
  index,
}: {
  program: (typeof import('@/content/programs.json'))[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="w-[78vw] shrink-0 snap-start sm:w-[420px] lg:w-[calc(33.333%-1rem)]"
    >
      <TiltCard className="group relative block overflow-hidden border border-graphite bg-obsidian">
        <Link href={`/programs#${program.id}`} className="block">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={program.image}
              alt={program.title}
              fill
              sizes="(min-width: 1024px) 33vw, 80vw"
              className="object-cover grayscale transition-all duration-[1200ms] ease-reveal group-hover:scale-[1.04] group-hover:grayscale-0"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent"
            />
            <span className="impact absolute left-5 top-5 text-xs text-gold">{program.number}</span>
          </div>

          <div className="relative p-5 sm:p-7">
            <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.26em] text-ash sm:text-[10px] sm:tracking-[0.28em]">
              <span>{program.duration}</span>
              <span className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-[2px] w-2.5 sm:w-3 ${i < program.intensity ? 'bg-gold' : 'bg-graphite'}`}
                  />
                ))}
              </span>
            </div>

            <h3 className="display mt-5 text-2xl text-ivory transition-colors duration-500 group-hover:text-gold sm:mt-6 sm:text-3xl">
              {program.title}
            </h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-ash sm:mt-3 sm:text-sm">
              {program.subtitle}
            </p>

            <span className="mt-6 flex items-center justify-between sm:mt-7">
              <span className="text-[10px] uppercase tracking-[0.22em] text-ivory/80 sm:text-[11px] sm:tracking-[0.24em]">
                Explore
              </span>
              <span className="relative block h-[1px] w-12 overflow-hidden bg-graphite">
                <span className="absolute inset-y-0 left-0 w-0 bg-gold transition-all duration-700 ease-reveal group-hover:w-full" />
              </span>
            </span>
          </div>
        </Link>
      </TiltCard>
    </motion.article>
  );
}
