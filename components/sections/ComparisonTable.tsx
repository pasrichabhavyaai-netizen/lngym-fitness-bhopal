'use client';

import { motion } from 'motion/react';
import { Check, X } from '@phosphor-icons/react';
import membership from '@/content/membership.json';
import { RevealText } from '@/components/animations/RevealText';

function renderCell(v: boolean | string) {
  if (v === true) return <Check size={18} weight="light" className="mx-auto text-gold" />;
  if (v === false) return <X size={16} weight="light" className="mx-auto text-ash/50" />;
  return <span className="text-sm text-ivory">{v}</span>;
}

export function ComparisonTable() {
  return (
    <section className="border-t border-graphite bg-charcoal py-24 md:py-32 lg:py-40">
      <div className="container-tight">
        <div className="flex items-center gap-4">
          <span className="gold-line" />
          <span className="text-[11px] uppercase tracking-[0.32em] text-gold">Compare</span>
        </div>
        <RevealText
          as="h2"
          className="display mt-8 max-w-2xl text-display-md text-ivory text-balance"
          stagger={0.05}
        >
          What's in each tier.
        </RevealText>

        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="border-b border-graphite">
                <th className="py-5 text-left text-[10px] uppercase tracking-[0.3em] text-ash">
                  Feature
                </th>
                <th className="py-5 text-center text-[10px] uppercase tracking-[0.3em] text-ash">
                  Monthly
                </th>
                <th className="py-5 text-center text-[10px] uppercase tracking-[0.3em] text-ash">
                  Quarterly
                </th>
                <th className="py-5 text-center text-[10px] uppercase tracking-[0.3em] text-gold">
                  Annual
                </th>
              </tr>
            </thead>
            <tbody>
              {membership.comparison.map((row, i) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-graphite/60 transition-colors hover:bg-obsidian/40"
                >
                  <td className="py-5 text-base text-ivory/90">{row.feature}</td>
                  <td className="py-5 text-center">{renderCell(row.monthly)}</td>
                  <td className="py-5 text-center">{renderCell(row.quarterly)}</td>
                  <td className="py-5 text-center bg-graphite/40">{renderCell(row.annual)}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
