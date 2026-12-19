import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Пользовательское соглашение",
  description: "Условия использования SaaS-сервиса СВОЙ.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-cream py-14 sm:py-20">
        <article className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
          <h1 className="heading-section text-ink">Пользовательское соглашение</h1>
          <p className="mt-3 text-[14.5px] text-ink-muted">
            Редакция от 19.12.2026 · Черновая редакция для MVP (проверьте с юристом перед масштабированием)
          </p>

          <div className="mt-10 space-y-6 text-[16px] leading-[1.65] text-ink/85">
            <section>
              <h2 className="font-display text-[20px] font-bold text-ink">1. Предмет соглашения</h2>
              <p className="mt-2">
                «СВОЙ» предоставляет заведениям общественного питания доступ к онлайн-витрине меню,
                форме приёма заказов, уведомлениям и личному кабинету управления по фиксированной
                подписке без комиссии с заказов.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[20px] font-bold text-ink">2. Пробный период и оплата</h2>
              <p className="mt-2">
                Новым заведениям предоставляется 14 дней бесплатного тестирования. Онлайн-эквайринг
                в текущей версии не используется — продление подписки оформляется по согласованию
                через поддержку сервиса.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[20px] font-bold text-ink">3. Ответственность за меню и заказы</h2>
              <p className="mt-2">
                Цены, наличие блюд, качество приготовления, расчёты с гостями и доставка находятся
                на стороне конкретного заведения.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[20px] font-bold text-ink">4. Связь с поддержкой</h2>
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
