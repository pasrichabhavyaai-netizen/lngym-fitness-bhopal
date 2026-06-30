'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'motion/react';
import { List, X, InstagramLogo } from '@phosphor-icons/react';
import site from '@/content/site.json';

const links = [
  { href: '/', label: 'Home' },
  { href: '/programs', label: 'Programs' },
  { href: '/membership', label: 'Membership' },
  { href: '/contact', label: 'Contact' },
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 32);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={[
          'fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500',
          scrolled
            ? 'border-b border-graphite/60 bg-obsidian/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        ].join(' ')}
      >
        <nav className="container-tight flex h-[72px] items-center justify-between lg:h-20">
          <Link
            href="/"
            aria-label={site.brand.name}
            className="group relative inline-flex items-center gap-2.5"
          >
            <span className="grid h-9 w-9 place-items-center border border-gold/60 transition-colors duration-300 group-hover:border-gold">
              <span className="display text-lg leading-none text-gold">LN</span>
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.32em] text-ash transition-colors duration-300 group-hover:text-ivory sm:inline">
              Bhopal
            </span>
          </Link>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group relative inline-block py-2 text-[13px] font-medium uppercase tracking-[0.22em] text-ivory/80 transition-colors duration-300 hover:text-ivory"
                  >
                    {l.label}
                    <span
                      className={[
                        'absolute -bottom-0.5 left-0 h-[1px] bg-gold transition-all duration-500 ease-reveal',
                        active ? 'w-full' : 'w-0 group-hover:w-full',
                      ].join(' ')}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="group relative hidden overflow-hidden rounded-full border border-gold px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.22em] text-gold transition-colors duration-500 hover:text-obsidian lg:inline-flex"
            >
              <span className="relative z-10">Free Trial</span>
              <span className="absolute inset-0 -z-0 -translate-x-full bg-gold transition-transform duration-500 ease-reveal group-hover:translate-x-0" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center text-gold transition-colors hover:text-gold-bright lg:hidden"
            >
              <List size={22} weight="light" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && <MobileMenu pathname={pathname} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[70] bg-obsidian"
    >
      <div className="container-tight flex h-[72px] items-center justify-between">
        <span className="display text-lg text-gold">LN</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid h-10 w-10 place-items-center text-gold"
        >
          <X size={22} weight="light" />
        </button>
      </div>

      <nav className="container-tight mt-12">
        <ul className="flex flex-col">
          {links.map((l, i) => (
            <motion.li
              key={l.href}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-graphite py-6"
            >
              <Link
                href={l.href}
                onClick={onClose}
                className="display flex items-baseline justify-between text-display-md text-ivory"
              >
                <span className={pathname === l.href ? 'text-gold' : ''}>{l.label}</span>
                <span className="text-xs uppercase tracking-[0.3em] text-ash">
                  0{links.indexOf(l) + 1}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="container-tight absolute inset-x-0 bottom-10"
      >
        <div className="flex items-center justify-between border-t border-graphite pt-6">
          <a
            href={site.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-ash transition-colors hover:text-gold"
          >
            <InstagramLogo size={18} weight="light" />
            {site.contact.instagramHandle}
          </a>
          <a
            href={`tel:${site.contact.phoneE164}`}
            className="text-sm tracking-wide text-ivory"
          >
            {site.contact.phoneDisplay}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
