import { Instagram, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export default function CabinetSupportPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-[26px] font-black text-ink sm:text-[32px]">
        Поддержка RU/KZ
      </h1>
      <p className="max-w-[52ch] text-[16px] text-ink-muted">
        Поможем загрузить меню, настроить зоны доставки, поменять цены или подключить свой домен.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <a
          href={buildWhatsAppUrl("Здравствуйте! Пишу из кабинета «СВОЙ» — нужна помощь.")}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[22px] border border-ink/12 bg-mustard p-6 text-ink"
        >
          <MessageCircle className="h-6 w-6" />
          <p className="mt-4 font-display text-[17px] font-bold">WhatsApp</p>
          <p className="mt-1 text-[14.5px]">{SITE_CONFIG.contacts.phoneDisplay}</p>
        </a>

        <a
          href={SITE_CONFIG.contacts.phoneHref}
          className="rounded-[22px] border border-ink/12 bg-white p-6 text-ink"
        >
          <Phone className="h-6 w-6 text-tomato-text" />
          <p className="mt-4 font-display text-[17px] font-bold">Звонок</p>
          <p className="mt-1 text-[14.5px]">{SITE_CONFIG.contacts.phoneDisplay}</p>
        </a>

        <a
          href={SITE_CONFIG.contacts.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[22px] border border-ink/12 bg-white p-6 text-ink"
        >
          <Instagram className="h-6 w-6 text-tomato-text" />
          <p className="mt-4 font-display text-[17px] font-bold">Instagram</p>
          <p className="mt-1 text-[14.5px]">{SITE_CONFIG.contacts.instagramHandle}</p>
        </a>
      </div>
    </div>
  );
}
