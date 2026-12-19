import Link from "next/link";
import { Instagram, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { BrandMark } from "./BrandMark";

const PRODUCT_LINKS = [
  { href: "/demo", label: "Живое демо" },
  { href: "/pricing", label: "Тарифы" },
  { href: "/how-it-works", label: "Как подключиться" },
  { href: "/case/burger-na-raione", label: "Кейс «Бургер на Районе»" },
  { href: "/contacts", label: "Контакты" },
] as const;

const ACCOUNT_LINKS = [
  { href: "/register", label: "Регистрация (14 дней бесплатно)" },
  { href: "/login", label: "Войти в кабинет" },
  { href: "/demo/cabinet", label: "Демо-кабинет" },
  { href: "/privacy", label: "Политика конфиденциальности" },
  { href: "/terms", label: "Пользовательское соглашение" },
] as const;

export function Footer() {
  const waHref = buildWhatsAppUrl("Здравствуйте! Есть вопрос про сервис «СВОЙ».");

  return (
    <footer className="on-dark border-t border-cream/10 bg-[#0e0e0e] pt-14 pb-28 text-cream md:pb-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Link href="/" className="group inline-flex rounded-lg">
              <BrandMark variant="light" />
            </Link>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.55] text-ink-on-dark-muted">
              Сайт-меню, приём заказов в WhatsApp и Telegram, админка и база
              гостей для фастфуда в Казахстане. 0% комиссии.
            </p>
            <p className="mt-4 text-[13px] leading-relaxed text-ink-on-dark-muted">
              ИП «СВОЙ» · Республика Казахстан, г. Алматы · БИН/ИИН: укажите
              актуальные реквизиты перед публичным запуском.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[13px] font-semibold text-cream/90">Сервис</p>
            <ul className="mt-4 space-y-2.5 text-[14.5px] text-ink-on-dark-muted">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-semibold text-cream/90">Кабинет и документы</p>
            <ul className="mt-4 space-y-2.5 text-[14.5px] text-ink-on-dark-muted">
              {ACCOUNT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-semibold text-cream/90">Контакты</p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="inline-flex h-11 w-fit items-center gap-2.5 rounded-full border border-cream/15 bg-cream/[0.05] px-4 text-[14.5px] font-medium text-cream transition-colors hover:border-mustard hover:text-mustard"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE_CONFIG.contacts.phoneDisplay}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-fit items-center gap-2.5 rounded-full border border-cream/15 bg-cream/[0.05] px-4 text-[14.5px] font-medium text-cream transition-colors hover:border-mustard hover:text-mustard"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={SITE_CONFIG.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-fit items-center gap-2.5 rounded-full border border-cream/15 bg-cream/[0.05] px-4 text-[14.5px] font-medium text-cream transition-colors hover:border-mustard hover:text-mustard"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                {SITE_CONFIG.contacts.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-6 text-[13.5px] text-ink-on-dark-muted sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.brandName}. Все права защищены.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="underline decoration-cream/25 underline-offset-4 hover:text-cream">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="underline decoration-cream/25 underline-offset-4 hover:text-cream">
              Условия сервиса
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
