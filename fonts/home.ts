import {
  Bricolage_Grotesque,
  Inter,
  JetBrains_Mono,
} from 'next/font/google';

export const homeHeading = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-home-heading',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const homeBody = Inter({
  subsets: ['latin'],
  variable: '--font-home-body',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const homeMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-home-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const homeFontVariables = [
  homeHeading.variable,
  homeBody.variable,
  homeMono.variable,
].join(' ');
