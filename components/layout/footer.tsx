import Link from "next/link";

import { Container } from "@/components/layout/container";
import { siteConfig } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const whatsappUrl = getWhatsAppUrl(siteConfig.contact.whatsapp);

  return (
    <footer className="bg-foreground text-white">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-semibold">Lumière</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-footer-muted">
              Klinik estetik medis premium dengan pendekatan personal, hasil
              natural, dan keahlian medis terpercaya.
            </p>
            <div className="mt-6 flex gap-4">
              <Link
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/90 hover:text-white"
              >
                Instagram
              </Link>
              <Link
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/90 hover:text-white"
              >
                TikTok
              </Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-footer-muted">
              Perawatan
            </p>
            <ul className="mt-4 space-y-3">
              {siteConfig.footerTreatments.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/90 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-footer-muted">
              Perusahaan
            </p>
            <ul className="mt-4 space-y-3">
              {siteConfig.footerCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/90 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-footer-muted">
              Kontak
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li>{siteConfig.contact.address}</li>
              <li>
                {siteConfig.contact.city}, {siteConfig.contact.province}
              </li>
              <li>{siteConfig.contact.hours}</li>
              <li>
                <Link href={whatsappUrl} className="hover:text-white">
                  WhatsApp
                </Link>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-4">
            {siteConfig.legal.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        </div>
      </Container>
    </footer>
  );
}
