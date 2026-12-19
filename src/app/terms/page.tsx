import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Пользовательское соглашение",
  description: "Условия использования сервиса СВОЙ.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-cream py-14 sm:py-20">
        <article className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
          <h1 className="heading-section text-ink">Пользовательское соглашение</h1>
          <p className="mt-3 text-[14px] text-ink-muted">
            Редакция от 19.12.2026 · Республика Казахстан
          </p>
          <div className="mt-8 space-y-6 text-[16px] leading-[1.65] text-ink/85">
            <section>
              <h2 className="font-display text-[19px] font-bold text-ink">1. Предмет</h2>
              <p className="mt-2">
                «СВОЙ» предоставляет заведениям сайт-меню, приём заказов в WhatsApp и Telegram,
                админку, базу гостей и аналитику по фиксированной подписке без комиссии с заказов.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[19px] font-bold text-ink">2. Демо и подключение</h2>
              <p className="mt-2">
                Свободное демо доступно без регистрации для ознакомления с интерфейсом и функциями.
                Подключение рабочего проекта и условия оплаты согласовываются на консультации.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[19px] font-bold text-ink">3. Контакты</h2>
              <p className="mt-2">
                Телефон:{" "}
                <a href={SITE_CONFIG.contacts.phoneHref} className="font-semibold underline">
                  {SITE_CONFIG.contacts.phoneDisplay}
                </a>{" "}
                · Instagram:{" "}
                <a
                  href={SITE_CONFIG.contacts.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline"
                >
                  {SITE_CONFIG.contacts.instagramHandle}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
