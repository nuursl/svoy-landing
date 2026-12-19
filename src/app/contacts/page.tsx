import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaFormSection } from "@/components/CtaFormSection";
import { ContactIcons } from "@/components/ContactIcons";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Свяжитесь с командой СВОЙ по телефону +7 778 597 03 37, в WhatsApp или Instagram @svoy_kazakhstan.",
  alternates: { canonical: "/contacts/" },
};

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-14 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <h1 className="heading-hero text-ink">Контакты</h1>
            <p className="mt-4 max-w-[48ch] text-[17.5px] leading-[1.55] text-ink-muted">
              Отвечаем на русском и казахском. Напишите в любой удобный канал или
              оставьте заявку ниже — она придёт сразу в Telegram.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ContactIcons size="md" />
              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="font-display text-[18px] font-bold text-ink hover:text-tomato-text sm:text-[20px]"
              >
                {SITE_CONFIG.contacts.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
        <CtaFormSection source="contacts" />
      </main>
      <Footer />
    </>
  );
}
