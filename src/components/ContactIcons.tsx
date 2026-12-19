import { Instagram, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

interface ContactIconsProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
  phone?: string;
  whatsapp?: string;
  instagramUrl?: string;
  instagramLabel?: string;
  waMessage?: string;
}

/**
 * Лаконичные одинаковые иконки связи без разнобойных текстовых подписей:
 * Телефон · WhatsApp · Instagram.
 */
export function ContactIcons({
  variant = "light",
  size = "md",
  phone = SITE_CONFIG.contacts.phoneDisplay,
  whatsapp = SITE_CONFIG.contacts.whatsappPhone,
  instagramUrl = SITE_CONFIG.contacts.instagramUrl,
  instagramLabel = SITE_CONFIG.contacts.instagramHandle,
  waMessage = "Здравствуйте! Интересует сервис «СВОЙ».",
}: ContactIconsProps) {
  const dim = size === "sm" ? "h-10 w-10" : "h-11 w-11";
  const iconDim = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  const classes =
    variant === "dark"
      ? "border-cream/20 bg-cream/[0.06] text-cream hover:border-mustard hover:bg-mustard hover:text-ink"
      : "border-ink/15 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-cream";

  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const waHref = buildWhatsAppUrl(waMessage, whatsapp);

  return (
    <div className="inline-flex items-center gap-2" role="group" aria-label="Контакты">
      <a
        href={phoneHref}
        aria-label={`Позвонить ${phone}`}
        title={`Позвонить ${phone}`}
        className={`inline-flex ${dim} shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${classes}`}
      >
        <Phone className={iconDim} strokeWidth={2} aria-hidden="true" />
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
        className={`inline-flex ${dim} shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${classes}`}
      >
        <svg
          viewBox="0 0 24 24"
          className={iconDim}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.88-9.92 9.88Zm5.44-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </a>

      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram ${instagramLabel}`}
        title={`Instagram ${instagramLabel}`}
        className={`inline-flex ${dim} shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${classes}`}
      >
        <Instagram className={iconDim} strokeWidth={2} aria-hidden="true" />
      </a>
    </div>
  );
}
