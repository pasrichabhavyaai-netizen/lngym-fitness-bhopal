import type { Metadata } from 'next';
import Image from 'next/image';
import { Phone, MapPin, InstagramLogo } from '@phosphor-icons/react/dist/ssr';
import { RevealText } from '@/components/animations/RevealText';
import { ContactForm } from '@/components/sections/ContactForm';
import { ContactMap } from '@/components/sections/ContactMap';
import { Hours } from '@/components/sections/Hours';
import site from '@/content/site.json';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Visit LN Gym at ${site.location.address}. Call ${site.contact.phoneDisplay} or book a free trial online.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero />

      <section className="bg-obsidian pb-24 md:pb-32 lg:pb-40">
        <div className="container-tight grid grid-cols-12 gap-y-16 lg:gap-x-12">
          {/* Form */}
          <div className="col-span-12 lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="gold-line" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-gold">Enquire</span>
            </div>
            <h2 className="display mt-6 text-display-md text-ivory">Tell us a little.</h2>
            <p className="mt-3 max-w-prose-tight text-base text-ash">
              A coach will read this and reply within one working day.
            </p>
            <div className="mt-12">
              <ContactForm />
            </div>
          </div>

          {/* Map */}
          <div className="col-span-12 lg:col-span-5">
            <ContactMap />
          </div>
        </div>
      </section>

      {/* Hours + quick contacts */}
      <section className="border-t border-graphite bg-charcoal py-20 md:py-28">
        <div className="container-tight grid grid-cols-12 gap-y-12 lg:gap-x-12">
          <div className="col-span-12 lg:col-span-6">
            <Hours />
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="gold-line" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-gold">Reach us</span>
            </div>
            <ul className="mt-6 space-y-5 border-t border-graphite pt-6">
              <li>
                <a
                  href={`tel:${site.contact.phoneE164}`}
                  className="group flex items-center justify-between gap-4 border-b border-graphite py-4 transition-colors hover:text-gold"
                >
                  <span className="flex items-center gap-3">
                    <Phone size={20} weight="light" className="text-gold" />
                    <span className="display text-2xl text-ivory">
                      {site.contact.phoneDisplay}
                    </span>
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-ash">Call</span>
                </a>
              </li>
              <li>
                <a
                  href={site.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 border-b border-graphite py-4 transition-colors hover:text-gold"
                >
                  <span className="flex items-center gap-3">
                    <InstagramLogo size={20} weight="light" className="text-gold" />
                    <span className="display text-2xl text-ivory">
                      {site.contact.instagramHandle}
                    </span>
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-ash">DM</span>
                </a>
              </li>
              <li className="border-b border-graphite py-4">
                <span className="flex items-start gap-3">
                  <MapPin size={20} weight="light" className="mt-1.5 shrink-0 text-gold" />
                  <span className="text-base leading-relaxed text-ivory/85">
                    {site.location.address}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function PageHero() {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian pt-28 pb-14 md:pt-44 md:pb-28 lg:pt-52 lg:pb-32">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-20">
        <Image
          src={site.imagery.contactHero}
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
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold">Contact</span>
          </div>
          <RevealText
            as="h1"
            trigger="mount"
            className="display mt-8 text-display-xl text-ivory text-balance"
            stagger={0.05}
          >
            Come by. Or call first.
          </RevealText>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <a
            href={`tel:${site.contact.phoneE164}`}
            className="display-italic block text-3xl text-gold transition-colors hover:text-gold-bright"
          >
            {site.contact.phoneDisplay}
          </a>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ash">
            {site.location.address}
          </p>
        </div>
      </div>
    </section>
  );
}
