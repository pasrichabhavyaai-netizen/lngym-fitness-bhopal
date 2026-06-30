import type { Metadata } from 'next';
import Image from 'next/image';
import { RevealText } from '@/components/animations/RevealText';
import { ProgramRow } from '@/components/sections/ProgramRow';
import { ProgramsSideNav } from '@/components/sections/ProgramsSideNav';
import { CTABanner } from '@/components/sections/CTABanner';
import programs from '@/content/programs.json';
import site from '@/content/site.json';

export const metadata: Metadata = {
  title: 'Programs',
  description:
    'Strength, Conditioning, Hyrox prep, and Private coaching. Every session at LN Gym Bhopal is programmed and coached.',
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero />
      <ProgramsSideNav />
      <div>
        {programs.map((p, i) => (
          <ProgramRow key={p.id} p={p} idx={i} />
        ))}
      </div>
      <CTABanner />
    </>
  );
}

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian pt-28 pb-16 md:pt-44 md:pb-32 lg:pt-52 lg:pb-40">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-25">
        <Image
          src={site.imagery.programsHero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover grayscale"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-obsidian/60 via-obsidian to-obsidian" />

      <div className="container-tight grid grid-cols-12 items-end gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <div className="flex items-center gap-4">
            <span className="gold-line" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold">Programs</span>
          </div>
          <RevealText
            as="h1"
            className="display mt-8 text-display-xl text-ivory text-balance"
            trigger="mount"
            stagger={0.05}
          >
            Four programs. One standard.
          </RevealText>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <p className="max-w-md text-[15px] leading-relaxed text-ash sm:text-base">
            Each programme is written by a coach. Periodised in blocks. Reviewed against your numbers, not your mood.
          </p>
        </div>
      </div>
    </section>
  );
}
