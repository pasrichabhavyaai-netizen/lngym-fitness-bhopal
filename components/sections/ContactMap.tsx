'use client';

import { MapPin } from '@phosphor-icons/react';
import { GoldButton } from '@/components/ui/GoldButton';
import site from '@/content/site.json';

export function ContactMap() {
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.location.address)}`;
  // Embedded map with dark filter overlay (we cannot inject styles into an iframe origin,
  // so we apply a CSS filter cap to keep the brand language coherent).
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(site.location.address)}&output=embed`;

  return (
    <div className="relative h-full min-h-[420px] overflow-hidden border border-graphite bg-graphite">
      <iframe
        title="LN Gym location"
        src={embed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full"
        style={{
          filter: 'invert(0.92) hue-rotate(180deg) brightness(0.85) contrast(1.05) saturate(0.6)',
        }}
        allowFullScreen
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-obsidian/95 via-obsidian/40 to-transparent p-6 pt-20">
        <div className="pointer-events-auto flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3 text-ivory">
            <MapPin size={20} weight="light" className="mt-0.5 shrink-0 text-gold" />
            <p className="max-w-sm text-sm leading-relaxed">{site.location.address}</p>
          </div>
          <GoldButton href={directions} variant="solid" withArrow>
            Get directions
          </GoldButton>
        </div>
      </div>
    </div>
  );
}
