import Link from 'next/link';
import { InstagramLogo, MapPin, Phone } from '@phosphor-icons/react/dist/ssr';
import site from '@/content/site.json';

const columns = [
  {
    title: 'Train',
    links: [
      { href: '/programs', label: 'Programs' },
      { href: '/membership', label: 'Membership' },
      { href: '/contact', label: 'Free trial' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/#identity', label: 'About' },
      { href: '/#trainers', label: 'Trainers' },
      { href: '/#testimonials', label: 'Reviews' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-graphite bg-obsidian">
      <div className="container-tight relative z-10 grid gap-12 py-16 sm:gap-16 sm:py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <Link
            href="/"
            aria-label={site.brand.name}
            className="inline-flex items-center gap-3"
          >
            <span className="grid h-10 w-10 place-items-center border border-gold/60">
              <span className="display text-xl leading-none text-gold">LN</span>
            </span>
            <span className="display text-2xl text-ivory">{site.brand.shortName}</span>
          </Link>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ash sm:mt-8 sm:text-base">
            A training room in Saket Nagar, Bhopal. Programmed strength, programmed conditioning, coaches who watch.
          </p>

          <div className="mt-7 flex items-center gap-3 sm:mt-10">
            <span className="impact text-sm text-gold">{site.rating.value}</span>
            <span className="text-gold">★</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-ash sm:text-xs">
              {site.rating.count} Google reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:col-span-4 lg:col-start-7">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold sm:text-[11px] sm:tracking-[0.3em]">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3 sm:mt-6">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[15px] text-ivory/85 transition-colors hover:text-gold sm:text-sm"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3 lg:col-start-11">
          <h4 className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold sm:text-[11px] sm:tracking-[0.3em]">
            Visit
          </h4>
          <ul className="mt-5 space-y-4 text-sm sm:mt-6">
            <li className="flex gap-3 text-ash">
              <MapPin size={18} weight="light" className="mt-0.5 shrink-0 text-gold" />
              <span className="text-[14px] leading-relaxed text-ivory/85 sm:text-sm">
                {site.location.address}
              </span>
            </li>
            <li>
              <a
                href={`tel:${site.contact.phoneE164}`}
                className="flex items-center gap-3 text-ivory/85 transition-colors hover:text-gold"
              >
                <Phone size={18} weight="light" className="text-gold" />
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ivory/85 transition-colors hover:text-gold"
              >
                <InstagramLogo size={18} weight="light" className="text-gold" />
                {site.contact.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-tight relative z-10 flex flex-col items-start gap-3 border-t border-graphite py-6 text-[10px] text-ash sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-8 sm:text-xs">
        <span>© {new Date().getFullYear()} {site.brand.name}.</span>
        <span className="uppercase tracking-[0.24em] sm:tracking-[0.28em]">
          Saket Nagar · Bhopal · 462024
        </span>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-1/2 hidden -translate-x-1/2 select-none whitespace-nowrap text-[clamp(8rem,22vw,18rem)] font-light leading-none text-ivory/[0.025] sm:block"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        LN GYM
      </div>
    </footer>
  );
}
