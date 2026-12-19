import type { Metadata } from "next";
import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaFormSection } from "@/components/CtaFormSection";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Свяжитесь с командой СВОЙ по телефону +7 778 597 03 37, в WhatsApp или Instagram @svoy_kazakhstan.",
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h1 className="heading-hero text-ink">Контакты</h1>
            <p className="mt-4 max-w-[50ch] text-[18px] leading-[1.55] text-ink-muted">
              Отвечаем быстро на русском и казахском. Напишите в WhatsApp или
              позвоните напрямую — покажем демо на вашем меню.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="flex flex-col rounded-[24px] border border-ink/12 bg-white/80 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-ink/30"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tomato text-ink">
                  <Phone className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[14px] text-ink-muted">Телефон</p>
                <p className="mt-1 font-display text-[17px] font-bold text-ink">
                  {SITE_CONFIG.contacts.phoneDisplay}
                </p>
              </a>

              <a
                href={buildWhatsAppUrl("Здравствуйте! Хочу обсудить подключение «СВОЙ».")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col rounded-[24px] border border-ink/12 bg-white/80 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-ink/30"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mustard text-ink">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[14px] text-ink-muted">WhatsApp</p>
                <p className="mt-1 font-display text-[17px] font-bold text-ink">
                  {SITE_CONFIG.contacts.phoneDisplay}
                </p>
              </a>

              <a
                href={SITE_CONFIG.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col rounded-[24px] border border-ink/12 bg-white/80 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-ink/30"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-cream">
                  <Instagram className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[14px] text-ink-muted">Instagram</p>
                <p className="mt-1 font-display text-[16px] font-bold text-ink break-all">
                  {SITE_CONFIG.contacts.instagramHandle}
                </p>
              </a>

              <div className="flex flex-col rounded-[24px] border border-ink/12 bg-paper p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-cream">
                  <MapPin className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[14px] text-ink-muted">Регион</p>
                <p className="mt-1 font-display text-[16px] font-bold text-ink">
                  Казахстан, Алматы
                </p>
                <p className="mt-1 text-[13.5px] text-ink-muted">
                  Подключаем заведения по всему KZ
                </p>
              </div>
            </div>
          </div>
        </section>
        <CtaFormSection source="contacts" />
      </main>
      <Footer />
    </>
  );
}
