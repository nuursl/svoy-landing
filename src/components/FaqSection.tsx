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
    a: "В WhatsApp и Telegram готовой карточкой.",
  },
  {
    q: "Можно ли принимать оплату онлайн?",
    a: "Да, Kaspi и картой. Или наличными курьеру.",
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
    q: "А если не понравится?",
    a: "14 дней бесплатно. Без договора и звонков «менеджеру».",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <h2 className="heading-section text-ink">Частые вопросы</h2>
          <p className="mt-4 max-w-[34ch] text-[16px] leading-[1.55] text-ink-muted">
            Коротко и по делу — без мелкого шрифта и скрытых условий.
          </p>
        </Reveal>

        <Reveal delayMs={60} className="lg:col-span-8">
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
                      className="flex min-h-[68px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-tomato-text"
                    >
                      <span className="font-display text-[16.5px] font-bold leading-snug tracking-[-0.015em] text-ink sm:text-[18.5px]">
                        {item.q}
                      </span>
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? "rotate-45 border-tomato bg-tomato text-ink"
                            : "border-ink/20 bg-paper/70 text-ink"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4.5 w-4.5" strokeWidth={2.4} />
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
                      <p className="max-w-[60ch] pb-6 text-[16px] leading-[1.58] text-ink-muted sm:text-[17px]">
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
