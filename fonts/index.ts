import { Rubik, Rajdhani } from 'next/font/google';

export const primary = Rubik({
  subsets: ['latin'],
  variable: '--font-primary',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

export const secondary = Rajdhani({
  subsets: ['latin'],
  variable: '--font-secondary',
  weight: ['400', '600', '700'],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});
