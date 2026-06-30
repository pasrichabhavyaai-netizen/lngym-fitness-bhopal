'use client';

import { motion } from 'motion/react';
import { Check } from '@phosphor-icons/react';
import { GoldButton } from '@/components/ui/GoldButton';
import { MagneticButton } from '@/components/ui/MagneticButton';
import membership from '@/content/membership.json';

export function PricingTiers() {
  // Render order: Monthly, Annual (highlighted center), Quarterly
  const ordered = [
    membership.tiers.find((t) => t.id === 'monthly')!,
    membership.tiers.find((t) => t.id === 'annual')!,
    membership.tiers.find((t) => t.id === 'quarterly')!,
  ];

  return (
    <section className="bg-obsidian py-24 md:py-32 lg:py-40">
      <div className="container-tight">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {ordered.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={[
                'group relative flex flex-col p-8 transition-all duration-500 hover:-translate-y-1 sm:p-10',
                tier.highlighted
                  ? 'border-2 border-gold bg-graphite md:scale-[1.02]'
                  : 'border border-graphite bg-charcoal hover:border-gold/40',
              ].join(' ')}
            >
              {tier.highlighted && (
                <span className="impact absolute -top-3 left-1/2 -translate-x-1/2 bg-gold px-3 py-1 text-[10px] text-obsidian">
                  Most chosen
                </span>
              )}

              <div className="flex items-baseline justify-between border-b border-graphite/60 pb-6">
                <h3 className="display text-3xl text-ivory">{tier.name}</h3>
                <span className="text-[10px] uppercase tracking-[0.3em] text-ash">
                  Tier 0{i + 1}
                </span>
              </div>

              <div className="mt-8">
                <p className="display text-display-md text-gold">{tier.price}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.24em] text-ash">{tier.period}</p>
              </div>

              <p className="mt-8 text-base leading-relaxed text-ivory/85">{tier.summary}</p>

              <ul className="mt-8 space-y-3 border-t border-graphite/60 pt-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-ivory/85">
                    <Check size={16} weight="bold" className="mt-1 shrink-0 text-gold" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <MagneticButton strength={0.2}>
                  <GoldButton
                    href="/contact"
                    variant={tier.highlighted ? 'solid' : 'outline'}
                    withArrow={false}
                    className="w-full"
                  >
                    {tier.cta}
                  </GoldButton>
                </MagneticButton>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs uppercase tracking-[0.28em] text-ash">
          All tiers include a complimentary first assessment with a coach.
        </p>
      </div>
    </section>
  );
}
