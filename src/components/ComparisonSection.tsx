import { Check, Minus } from "lucide-react";
import { Reveal } from "./Reveal";

const ROWS = [
  {
    label: "Комиссия",
    aggregator: "25–35%",
    svoy: "0%",
  },
  {
    label: "Гость",
    aggregator: "у площадки",
    svoy: "ваш",
  },
  {
    label: "База клиентов",
    aggregator: "нет",
    svoy: "да",
  },
  {
    label: "Повторные заказы",
    aggregator: "платите снова",
    svoy: "бесплатно",
  },
  {
    label: "Запуск",
    aggregator: "дни-недели",
    svoy: "48 часов",
  },
] as const;

export function ComparisonSection() {
  return (
    <section className="on-dark bg-ink py-20 text-cream sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[720px]">
          <h2 className="heading-section text-balance text-cream">
            Агрегатор vs свой канал
          </h2>
          <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.55] text-ink-on-dark-muted sm:text-[18px]">
            Агрегатор нужен для поиска новых людей. Постоянных выгоднее
            принимать напрямую.
          </p>
        </Reveal>

        {/* Десктопная таблица (2 колонки данных + подпись параметра) */}
        <Reveal delayMs={80} className="mt-12 hidden md:block lg:mt-16">
          <div className="overflow-hidden rounded-[28px] border border-cream/12 bg-ink-soft">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-cream/12">
                  <th className="w-[30%] py-6 pl-8 pr-4 text-[14px] font-medium text-ink-on-dark-muted">
                    Параметр
                  </th>
                  <th className="w-[35%] px-6 py-6 text-[18px] font-display font-bold tracking-[-0.02em] text-ink-on-dark-muted">
                    Агрегатор
                  </th>
                  <th className="w-[35%] border-l-2 border-tomato bg-tomato/[0.12] px-8 py-6 font-display text-[20px] font-extrabold tracking-[-0.02em] text-mustard">
                    Свой канал
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={
                      idx < ROWS.length - 1
                        ? "border-b border-cream/10"
                        : undefined
                    }
                  >
                    <th
                      scope="row"
                      className="py-6 pl-8 pr-4 text-[17px] font-medium text-cream/90"
                    >
                      {row.label}
                    </th>
                    <td className="px-6 py-6 text-[18px] font-medium text-ink-on-dark-muted">
                      <span className="inline-flex items-center gap-2.5">
                        <Minus
                          className="h-4 w-4 text-cream/30"
                          aria-hidden="true"
                        />
                        {row.aggregator}
                      </span>
                    </td>
                    <td className="border-l-2 border-tomato bg-tomato/[0.08] px-8 py-6 text-[20px] font-bold text-cream tabular-nums">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mustard text-ink">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                        </span>
                        {row.svoy}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Мобильная версия — карточками */}
        <div className="mt-10 space-y-3 md:hidden">
          {ROWS.map((row) => (
            <div
              key={row.label}
              className="rounded-[20px] border border-cream/12 bg-ink-soft p-4"
            >
              <p className="text-[13px] font-medium text-ink-on-dark-muted">
                {row.label}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-[14px] bg-cream/[0.04] px-3.5 py-3">
                  <p className="text-[11.5px] text-ink-on-dark-muted">
                    Агрегатор
                  </p>
                  <p className="mt-1 text-[16px] font-medium text-cream/70">
                    {row.aggregator}
                  </p>
                </div>
                <div className="rounded-[14px] border border-tomato/50 bg-tomato/[0.14] px-3.5 py-3">
                  <p className="text-[11.5px] font-semibold text-mustard">
                    Свой канал
                  </p>
                  <p className="mt-1 text-[16px] font-bold text-cream tabular-nums">
                    {row.svoy}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
