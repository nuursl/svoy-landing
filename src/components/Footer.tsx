import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { BrandMark } from "./BrandMark";
import { ContactIcons } from "./ContactIcons";

const LINKS = [
  { href: "/demo/", label: "Демо" },
  { href: "/how-it-works/", label: "Как подключиться" },
  { href: "/pricing/", label: "Цены" },
  { href: "/case/burger-na-raione/", label: "Кейс" },
  { href: "/contacts/", label: "Контакты" },
] as const;

export function Footer() {
  return (
    <footer className="on-dark border-t border-cream/10 bg-[#0e0e0e] pt-12 pb-24 text-cream md:pb-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-3">
            <Link href="/" className="group inline-flex rounded-lg">
              <BrandMark variant="light" />
            </Link>
            <p className="max-w-[38ch] text-[14.5px] leading-[1.55] text-ink-on-dark-muted">
              Свой канал заказов для фастфуда в Казахстане. 0% комиссии.
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14.5px] text-ink-on-dark-muted"
            aria-label="Ссылки футера"
          >
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-cream">
                {link.label}
              </Link>
            ))}
          </nav>

          <ContactIcons variant="dark" size="md" />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-6 text-[13px] text-ink-on-dark-muted sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.brandName} · Республика Казахстан</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy/" className="hover:text-cream underline underline-offset-4 decoration-cream/25">
              Политика конфиденциальности
            </Link>
            <Link href="/terms/" className="hover:text-cream underline underline-offset-4 decoration-cream/25">
              Условия сервиса
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
