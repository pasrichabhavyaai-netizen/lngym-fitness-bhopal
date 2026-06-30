'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Quotes } from '@phosphor-icons/react';
import testimonials from '@/content/testimonials.json';
import { RevealText } from '@/components/animations/RevealText';
import { SectionLine } from '@/components/animations/SectionLine';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const progress = ((index + 1) / testimonials.length) * 100;

  return (
    <section id="testimonials" className="bg-obsidian py-20 md:py-32 lg:py-44">
      <div className="container-tight grid grid-cols-12 gap-y-10 lg:gap-x-10">
        <div className="col-span-12 lg:col-span-4">
          <SectionLine label="Members" />
          <RevealText
            as="h2"
            className="display mt-7 text-display-md text-ivory text-balance"
            stagger={0.05}
          >
            The people in the room.
          </RevealText>
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ash sm:text-base">
            Unedited words from members training with us today.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="relative border-l border-graphite pl-7 sm:pl-8 lg:pl-12">
            <Quotes
              size={28}
              weight="fill"
              className="absolute -left-3 top-0 bg-obsidian px-1 text-gold sm:-left-4 sm:!text-[32px]"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="display max-w-3xl text-[1.6rem] leading-[1.18] text-ivory text-pretty sm:text-display-md sm:leading-[1.15]">
                  {t.quote}
                </p>
                <div className="mt-10 flex items-center gap-4 sm:mt-12">
                  <div className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-graphite sm:h-12 sm:w-12">
                    <Image src={t.avatar} alt={t.name} fill sizes="48px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[15px] text-ivory sm:text-base">{t.name}</p>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-ash sm:text-xs sm:tracking-[0.24em]">
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Gold progress scrub — subtle status, not aggressive */}
            <div className="mt-12 sm:mt-14">
              <div className="relative h-px w-full bg-graphite">
                <motion.span
                  aria-hidden
                  className="absolute inset-y-0 left-0 block bg-gold"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <button
                    onClick={prev}
                    aria-label="Previous quote"
                    className="grid h-10 w-10 place-items-center border border-graphite text-ivory transition-colors hover:border-gold hover:text-gold sm:h-11 sm:w-11"
                    data-cursor="hover"
                  >
                    <ArrowLeft size={14} weight="light" />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next quote"
                    className="grid h-10 w-10 place-items-center border border-graphite text-ivory transition-colors hover:border-gold hover:text-gold sm:h-11 sm:w-11"
                    data-cursor="hover"
                  >
                    <ArrowRight size={14} weight="light" />
                  </button>
                </div>
                <div className="impact text-[13px] text-ash tab-nums sm:text-sm">
                  <span className="text-ivory">0{index + 1}</span>
                  <span className="mx-2 text-graphite">/</span>
                  <span>0{testimonials.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
