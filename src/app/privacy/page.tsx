import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Порядок обработки персональных данных в сервисе СВОЙ.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-cream py-14 sm:py-20">
        <article className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
          <h1 className="heading-section text-ink">Политика конфиденциальности</h1>
          <p className="mt-3 text-[14px] text-ink-muted">
            Редакция от 19.12.2026 · Республика Казахстан
          </p>
          <div className="mt-8 space-y-6 text-[16px] leading-[1.65] text-ink/85">
            <section>
              <h2 className="font-display text-[19px] font-bold text-ink">1. Какие данные обрабатываются</h2>
              <p className="mt-2">
                При отправке заявки на консультацию обрабатываются имя, номер телефона/WhatsApp,
                город и количество точек — исключительно для обратной связи по вашему запросу.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[19px] font-bold text-ink">2. Демо-режим</h2>
              <p className="mt-2">
                Тестовые заказы на странице /demo сохраняются только локально в браузере и не
                передаются третьим лицам.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[19px] font-bold text-ink">3. Контакты</h2>
              <p className="mt-2">
                По вопросам удаления данных:{" "}
                <a href={SITE_CONFIG.contacts.phoneHref} className="font-semibold underline">
                  {SITE_CONFIG.contacts.phoneDisplay}
                </a>{" "}
                или{" "}
                <a
                  href={SITE_CONFIG.contacts.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline"
                >
                  WhatsApp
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
