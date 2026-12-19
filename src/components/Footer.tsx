import { Instagram, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { BrandMark } from "./BrandMark";

const FOOTER_LINKS = [
  { href: "#how", label: "Как работает" },
  { href: "#features", label: "Возможности" },
  { href: "#pricing", label: "Цены" },
  { href: "#case", label: "Кейс" },
  { href: "#faq", label: "FAQ" },
] as const;

export function Footer() {
  const waHref = buildWhatsAppUrl("Здравствуйте! Есть вопрос про сервис «СВОЙ».");

  return (
    <footer className="on-dark border-t border-cream/10 bg-[#0e0e0e] pt-14 pb-28 text-cream md:pb-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Бренд */}
          <div className="md:col-span-5">
            <a href="#top" className="group inline-flex rounded-lg">
              <BrandMark variant="light" />
            </a>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.55] text-ink-on-dark-muted">
              Сайт-меню, приём заказов в WhatsApp и Telegram, админка и база
              гостей для фастфуда в Казахстане. 0% комиссии.
            </p>
          </div>

          {/* Разделы */}
          <div className="md:col-span-3">
            <p className="text-[13px] font-semibold text-cream/90">Разделы</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ink-on-dark-muted">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Контакты */}
          <div className="md:col-span-4">
            <p className="text-[13px] font-semibold text-cream/90">Контакты</p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-fit items-center gap-2.5 rounded-full border border-cream/15 bg-cream/[0.05] px-5 text-[15px] font-medium text-cream transition-colors hover:border-mustard hover:text-mustard"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                WhatsApp · {SITE_CONFIG.contacts.whatsappDisplay}
              </a>
              <a
                href={SITE_CONFIG.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-fit items-center gap-2.5 rounded-full border border-cream/15 bg-cream/[0.05] px-5 text-[15px] font-medium text-cream transition-colors hover:border-mustard hover:text-mustard"
              >
                <Instagram className="h-4.5 w-4.5" aria-hidden="true" />
                Instagram · {SITE_CONFIG.contacts.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-6 text-[13.5px] text-ink-on-dark-muted sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.brandName}</p>
          <a
            href={SITE_CONFIG.links.privacyUrl}
            className="underline decoration-cream/25 underline-offset-4 transition-colors hover:text-cream"
          >
            Политика конфиденциальности (плейсхолдер)
          </a>
        </div>
      </div>
    </footer>
  );
}
