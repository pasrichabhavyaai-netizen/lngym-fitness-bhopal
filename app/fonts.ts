import { Cormorant_Garamond, Anton, Manrope } from 'next/font/google';

// PLACEHOLDER: Replace with self-hosted Boska / PP Editorial New from Pangram Pangram
// when licensed. Cormorant Garamond is the closest free editorial serif.
export const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
});

export const impactFont = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-impact',
  display: 'swap',
});

// PLACEHOLDER: Replace with self-hosted Satoshi from Indian Type Foundry when licensed.
export const bodyFont = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
  preload: true,
});
