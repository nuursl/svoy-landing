import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Порядок обработки и защиты персональных данных в сервисе СВОЙ.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-cream py-14 sm:py-20">
        <article className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
          <h1 className="heading-section text-ink">Политика конфиденциальности</h1>
          <p className="mt-3 text-[14.5px] text-ink-muted">
            Редакция от 19.12.2026 · Республика Казахстан
          </p>

          <div className="mt-10 space-y-6 text-[16px] leading-[1.65] text-ink/85">
            <section>
              <h2 className="font-display text-[20px] font-bold text-ink">1. Какие данные мы собираем</h2>
              <p className="mt-2">
                При отправке заявки, регистрации заведения или оформлении заказа через витрину
                могут обрабатываться: имя, номер телефона/WhatsApp, email, город, адрес доставки
                и состав заказа.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[20px] font-bold text-ink">2. Зачем они нужны</h2>
              <p className="mt-2">
                Данные используются исключительно для работы сервиса «СВОЙ», связи с владельцами
                заведений, передачи заказов заведению и ведения истории заказов в личном кабинете
                конкретного заведения. База гостей каждого заведения изолирована.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[20px] font-bold text-ink">3. Безопасность</h2>
              <p className="mt-2">
                Пароли хранятся только в виде криптографического хеша (`bcrypt`), сессии — в
                защищённых `HttpOnly` cookie. Мы не передаём персональные данные третьим лицам
                для сторонней рекламы.
              </p>
            </section>
            <section>
              <h2 className="font-display text-[20px] font-bold text-ink">4. Удаление данных и контакты</h2>
              <p className="mt-2">
                По вопросам доступа, исправления или удаления персональных данных свяжитесь с нами:{" "}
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
