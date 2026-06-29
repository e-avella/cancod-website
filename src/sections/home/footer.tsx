import { CustomLink } from '@/src/components/custom-link';
import { companyContact } from '@/src/lib/company';

const pageLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/project' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

const serviceLinks = [
  { label: 'Theme development', href: '/services/theme-development' },
  { label: 'App development', href: '/services/app-development' },
  { label: 'Migration', href: '/services/store-setup-migration' },
  { label: 'Shopify Plus', href: '/services/shopify-plus' },
  { label: 'Integrations', href: '/services/custom-integrations' },
];

export function HomeFooter() {
  return (
    <footer className="border-t border-rule px-7 pb-10 pt-14">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1.2fr]">
          <div className="md:col-span-2 xl:col-span-1">
            <CustomLink
              href="/"
              className="mb-4 inline-flex items-center gap-0.5 font-home-mono text-[19px] font-semibold text-ink"
            >
              Can<span className="text-brand-green">Cod</span>
              <span className="animate-cursor-blink text-brand-amber">_</span>
            </CustomLink>
            <p className="max-w-[34ch] text-[15px] text-graphite">
              Your full-stack Shopify development partner. We build and scale
              stores, custom themes, and apps.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
              Pages
            </h4>
            <ul className="space-y-2.5">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <CustomLink
                    href={link.href}
                    className="text-[15px] text-ink transition hover:text-brand-green"
                  >
                    {link.label}
                  </CustomLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <CustomLink
                    href={link.href}
                    className="text-[15px] text-ink transition hover:text-brand-green"
                  >
                    {link.label}
                  </CustomLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
              Contact
            </h4>
            <div className="space-y-2.5 text-sm text-graphite">
              <p>{companyContact.fullAddress}</p>
              <p>
                <a
                  href={`mailto:${companyContact.email}`}
                  className="text-ink transition hover:text-brand-green"
                >
                  {companyContact.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${companyContact.phoneTel}`}
                  className="text-ink transition hover:text-brand-green"
                >
                  {companyContact.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
          <span className="font-home-mono text-[12.5px] text-graphite">
            © CanCod {new Date().getFullYear()} — Shopify Development. All
            rights reserved.
          </span>
          <span className="font-home-mono text-[12.5px] text-graphite">
            built &amp; maintained in-house
          </span>
        </div>
      </div>
    </footer>
  );
}
