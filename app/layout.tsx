import './globals.css';
import { JsonLd } from '@/src/components/seo/json-ld';
import { rootMetadata } from '@/src/lib/seo/metadata';
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '@/src/lib/seo/schema';
import { homeFontVariables } from '@/fonts/home';
import { AOSInit } from '@/src/utils/aos';
import { ScrollToTopButton } from '@/src/components/scroll-to-top';
import { cn } from '@/src/utils/shadcn';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/src/components/theme-provider';

interface Props {
  children: React.ReactNode;
}

export const metadata = rootMetadata;

export default async function RootLayout({ children }: Props) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(homeFontVariables, 'scroll-smooth antialiased')}
    >
      <AOSInit />
      <body>
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div
            className={cn(
              'min-h-screen bg-paper font-home-body text-[17px] leading-[1.6] text-ink'
            )}
          >
            <main>{children}</main>
            <ScrollToTopButton />
          </div>
        </ThemeProvider>
        <Toaster
          richColors
          position="top-right"
          closeButton
          visibleToasts={9}
        />
      </body>
    </html>
  );
}
