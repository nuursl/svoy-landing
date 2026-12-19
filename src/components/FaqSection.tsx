"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const FAQ_ITEMS = [
  {
    q: "Это заменит Wolt/Glovo?",
    a: "Нет. Агрегатор оставьте для новых гостей, свой канал — для повторных. Так комиссию вы платите только за новых.",
  },
  {
    q: "Нужно ли мобильное приложение?",
    a: "Нет. Сайт открывается по ссылке и работает на любом телефоне.",
  },
  {
    q: "Сколько занимает запуск?",
    a: "48 часов, если есть меню и фото. Меню можем собрать сами.",
  },
  {
    q: "Как приходят заказы?",
    a: "В WhatsApp и Telegram готовой карточкой с составом, адресом и суммой.",
  },
  {
    q: "Можно ли принимать оплату онлайн?",
    a: "Да, поддерживаются Kaspi, карта и наличные курьеру.",
  },
  {
    q: "Кому принадлежат гости?",
    a: "Вам. База и история заказов остаются у заведения.",
  },
  {
    q: "Есть ли комиссия с заказов?",
    a: "Нет. Только фиксированная подписка.",
  },
  {
    q: "Как посмотреть сервис до оплаты?",
    a: "Откройте свободное живое демо на сайте — регистрация не нужна. Если нужны детали под ваше меню, оставьте заявку на консультацию.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
          <h2 className="heading-section text-ink">Частые вопросы</h2>
          <p className="mt-4 max-w-[32ch] text-[16px] leading-[1.55] text-ink-muted">
            Коротко и по делу — без мелкого шрифта.
          </p>
        </Reveal>

        <Reveal delayMs={40} className="lg:col-span-8">
          <div className="border-t border-ink/15">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div key={item.q} className="border-b border-ink/15">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-tomato-text"
                    >
                      <span className="font-display text-[16px] font-bold leading-snug tracking-[-0.015em] text-ink sm:text-[18px]">
                        {item.q}
                      </span>
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? "rotate-45 border-tomato bg-tomato text-ink"
                            : "border-ink/20 bg-paper text-ink"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" strokeWidth={2.4} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="accordion-content"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <div className="accordion-inner">
                      <p className="max-w-[60ch] pb-5 text-[15.5px] leading-[1.58] text-ink-muted sm:text-[16.5px]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
