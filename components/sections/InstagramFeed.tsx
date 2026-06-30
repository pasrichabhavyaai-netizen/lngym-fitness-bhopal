'use client';

import Image from 'next/image';
import { InstagramLogo, ArrowUpRight } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import site from '@/content/site.json';
import { RevealText } from '@/components/animations/RevealText';
import { SectionLine } from '@/components/animations/SectionLine';

export function InstagramFeed() {
  return (
    <section className="border-y border-graphite bg-charcoal py-16 md:py-24 lg:py-32">
      <div className="container-tight">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end sm:gap-6">
          <div>
            <SectionLine label="From the floor" />
            <RevealText
              as="h2"
              className="display mt-6 text-display-md text-ivory"
              stagger={0.05}
            >
              On Instagram.
            </RevealText>
          </div>
          <a
            href={site.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-bright sm:text-[12px] sm:tracking-[0.24em]"
          >
            <InstagramLogo size={16} weight="light" />
            {site.contact.instagramHandle}
            <ArrowUpRight
              size={14}
              weight="bold"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      <div className="mt-10 overflow-hidden sm:mt-14">
        <div className="flex animate-marquee gap-3 will-change-transform sm:gap-4">
          {[...site.instagramTiles, ...site.instagramTiles].map((src, i) => (
            <motion.a
              key={`${src}-${i}`}
              href={site.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square h-[200px] shrink-0 overflow-hidden bg-obsidian sm:h-[260px] md:h-[300px]"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={src}
                alt="LN Gym floor"
                fill
                sizes="300px"
                className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-obsidian/0 transition-colors duration-500 group-hover:bg-obsidian/30"
              />
              <InstagramLogo
                size={26}
                weight="light"
                className="absolute right-4 top-4 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
