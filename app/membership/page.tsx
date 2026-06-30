import type { Metadata } from 'next';
import Image from 'next/image';
import { RevealText } from '@/components/animations/RevealText';
import { PricingTiers } from '@/components/sections/PricingTiers';
import { ComparisonTable } from '@/components/sections/ComparisonTable';
import { FAQ } from '@/components/sections/FAQ';
import { CTABanner } from '@/components/sections/CTABanner';
import site from '@/content/site.json';

export const metadata: Metadata = {
  title: 'Membership',
  description: 'Monthly, Quarterly, and Annual memberships at LN Gym Bhopal. Programmed training and coaching, included.',
};

export default function MembershipPage() {
  return (
    <>
      <PageHero />
      <PricingTiers />
      <ComparisonTable />
      <FAQ />
      <CTABanner />
    </>
  );
}

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian pt-28 pb-14 md:pt-44 md:pb-28 lg:pt-52 lg:pb-32">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-20">
        <Image
          src={site.imagery.membershipHero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover grayscale"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian/70 via-obsidian to-obsidian" />

      <div className="container-tight grid grid-cols-12 items-end gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <div className="flex items-center gap-4">
            <span className="gold-line" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold">Membership</span>
          </div>
          <RevealText
            as="h1"
            trigger="mount"
            className="display mt-8 text-display-xl text-ivory text-balance"
            stagger={0.05}
          >
            Commit, and we will keep up our end.
          </RevealText>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <p className="max-w-md text-[15px] leading-relaxed text-ash sm:text-base">
            Three ways to join. One standard. Membership is a commitment, not a transaction.
          </p>
        </div>
      </div>
    </section>
  );
}
