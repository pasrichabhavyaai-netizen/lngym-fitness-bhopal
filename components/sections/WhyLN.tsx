'use client';

import { motion } from 'motion/react';
import { Barbell, ChartLineUp, UsersThree } from '@phosphor-icons/react';
import { RevealText } from '@/components/animations/RevealText';
import { SectionLine } from '@/components/animations/SectionLine';

const pillars = [
  {
    icon: Barbell,
    title: 'Programmed, not improvised',
    body: 'Every session is written. Every block has a goal.',
  },
  {
    icon: ChartLineUp,
    title: 'Measured progress',
    body: 'Strength, conditioning, body comp reviewed every four weeks.',
  },
  {
    icon: UsersThree,
    title: 'Coaches who watch',
    body: 'Eyes on every rep. Cues when you need them. Quiet when you don’t.',
  },
];

export function WhyLN() {
  return (
    <section className="bg-obsidian py-20 md:py-32 lg:py-44">
      <div className="container-tight">
        <SectionLine label="Why LN" />

        <RevealText
          as="h2"
          className="display mt-7 max-w-3xl text-display-lg text-ivory text-balance"
          stagger={0.05}
        >
          Three things we do, every day.
        </RevealText>

        <div className="mt-14 grid grid-cols-1 gap-px border border-graphite bg-graphite md:mt-20 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-obsidian p-8 transition-colors duration-500 hover:bg-charcoal sm:p-10 lg:p-12"
            >
              {/* Gold accent line that draws on hover */}
              <span
                aria-hidden
                className="absolute left-0 top-0 h-[2px] w-0 bg-gold transition-all duration-700 ease-reveal group-hover:w-full"
              />

              <p.icon
                size={32}
                weight="light"
                className="text-gold transition-transform duration-700 ease-reveal group-hover:-translate-y-1 sm:!text-[36px]"
              />
              <h3 className="display mt-7 text-xl text-ivory sm:mt-10 sm:text-2xl">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ash sm:mt-4 sm:text-base">{p.body}</p>
              <span className="impact absolute right-6 top-6 text-[11px] text-ash/50 sm:right-8 sm:top-8 sm:text-xs">
                0{i + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
