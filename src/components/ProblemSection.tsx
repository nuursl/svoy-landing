import { ArrowDown, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="on-dark relative overflow-hidden bg-ink py-20 text-cream sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[760px]">
          <h2 className="heading-section text-balance text-cream">
            Агрегатор забирает до 30% с каждого заказа
          </h2>
          <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.55] text-ink-on-dark-muted sm:text-[19px]">
            Вы платите за гостя каждый раз — и он остаётся чужим. Контакты,
            история заказов и повторные продажи — не ваши.
          </p>
        </Reveal>

        {/* Крупный постер расчёта одного заказа */}
        <Reveal
          delayMs={80}
          className="mt-12 overflow-hidden rounded-[24px] border border-cream/12 bg-ink-soft p-6 sm:p-10 lg:mt-14 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-5">
            {/* 1. Чек */}
            <div>
              <p className="text-[14px] font-medium text-ink-on-dark-muted">
                Заказ на
              </p>
              <p className="problem-figure mt-2 text-cream">10&nbsp;000&nbsp;₸</p>
            </div>

            <div className="flex items-center text-cream/35">
              <ArrowRight className="hidden h-8 w-8 lg:block" strokeWidth={2.2} />
              <ArrowDown className="h-6 w-6 lg:hidden" strokeWidth={2.2} />
            </div>

            {/* 2. Агрегатору */}
            <div>
              <p className="text-[14px] font-medium text-tomato-on-dark">
                Агрегатору (30%)
              </p>
              <p className="problem-figure mt-2 text-tomato-on-dark">
                −3&nbsp;000&nbsp;₸
              </p>
            </div>

            <div className="flex items-center text-cream/35">
              <ArrowRight className="hidden h-8 w-8 lg:block" strokeWidth={2.2} />
              <ArrowDown className="h-6 w-6 lg:hidden" strokeWidth={2.2} />
            </div>

            {/* 3. Вам */}
            <div>
              <p className="text-[14px] font-medium text-mustard">Вам в кассу</p>
              <p className="problem-figure mt-2 text-mustard">
                7&nbsp;000&nbsp;₸
              </p>
            </div>
          </div>

          {/* Наглядная шкала деления 70/30 */}
          <div
            className="mt-8 flex h-4 w-full overflow-hidden rounded-full bg-cream/10 sm:mt-10 sm:h-5"
            role="img"
            aria-label="70 процентов остаётся заведению, 30 процентов забирает агрегатор"
          >
            <div className="h-full w-[70%] bg-mustard" />
            <div className="h-full w-[30%] bg-tomato" />
          </div>
          <div className="mt-2.5 flex justify-between text-[13px] font-medium text-ink-on-dark-muted">
            <span>70% — продукты, кухня, аренда, команда</span>
            <span className="text-tomato-on-dark">30% — комиссия</span>
          </div>

          {/* Потеря за месяц */}
          <div className="mt-10 border-t border-cream/12 pt-8 sm:mt-12 sm:pt-10">
            <p className="text-[16px] text-ink-on-dark-muted sm:text-[18px]">
              Если 10 таких заказов в день:
            </p>
            <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-6">
              <p className="problem-monthly text-tomato-on-dark">
                900&nbsp;000&nbsp;₸
              </p>
              <p className="pb-1 text-[20px] font-semibold leading-tight text-cream sm:pb-2 sm:text-[26px]">
                в месяц уходит мимо кассы
              </p>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 max-w-[68ch] text-[13.5px] leading-relaxed text-ink-on-dark-muted">
          Комиссии Wolt/Glovo/Яндекса — 25–35%, с рекламой бывает выше.
          Проверьте свой договор.
        </p>
      </div>
    </section>
  );
}
