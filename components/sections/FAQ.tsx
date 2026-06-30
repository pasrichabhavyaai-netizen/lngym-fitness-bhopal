'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from '@phosphor-icons/react';
import membership from '@/content/membership.json';
import { RevealText } from '@/components/animations/RevealText';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-obsidian py-24 md:py-32 lg:py-40">
      <div className="container-tight grid grid-cols-12 gap-y-12 lg:gap-x-12">
        <div className="col-span-12 lg:col-span-4">
          <div className="flex items-center gap-4">
            <span className="gold-line" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold">FAQ</span>
          </div>
          <RevealText
            as="h2"
            className="display mt-8 text-display-md text-ivory text-balance"
            stagger={0.05}
          >
            Things people ask.
          </RevealText>
          <p className="mt-6 max-w-xs text-base leading-relaxed text-ash">
            If yours isn't here, call us. We answer the phone.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <ul className="border-t border-graphite">
            {membership.faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className="border-b border-graphite">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left transition-colors hover:text-gold"
                    data-cursor="hover"
                  >
                    <span className="display text-xl text-ivory transition-colors group-hover:text-gold sm:text-2xl">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="grid h-9 w-9 shrink-0 place-items-center border border-graphite text-gold"
                    >
                      <Plus size={16} weight="light" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 pr-16 text-base leading-relaxed text-ash">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
