"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SITE_CONFIG, formatKzt } from "@/lib/site-config";
import { Reveal } from "./Reveal";

export function PricingSection() {
  const [billing, setBilling] = useState<"month" | "year">("month");
  const { pricing } = SITE_CONFIG;
  const isYearly = billing === "year";

  return (
    <section
      id="pricing"
      className="bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-[700px]">
            <h2 className="heading-section text-balance text-ink">
              Прозрачная подписка. Без процента с заказов.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.55] text-ink-muted sm:text-[18px]">
              Внедрение {formatKzt(pricing.setupFee)}.{" "}
              {pricing.trialDays} дней бесплатно. При оплате за год −15%.
            </p>
          </Reveal>

          {/* Переключатель Месяц / Год */}
          <Reveal delayMs={60}>
            <div
              className="inline-flex items-center rounded-full border border-ink/15 bg-paper p-1.5"
              role="group"
              aria-label="Период оплаты"
            >
              <button
                type="button"
                onClick={() => setBilling("month")}
                aria-pressed={!isYearly}
                className={`h-11 rounded-full px-5 text-[14.5px] font-semibold transition-all duration-200 ${
                  !isYearly
                    ? "bg-ink text-cream shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Месяц
              </button>
              <button
                type="button"
                onClick={() => setBilling("year")}
                aria-pressed={isYearly}
                className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14.5px] font-semibold transition-all duration-200 ${
                  isYearly
                    ? "bg-ink text-cream shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Год
                <span className="rounded-full bg-mustard px-2 py-0.5 text-[11.5px] font-bold text-ink">
                  −15%
                </span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* 3 тарифа */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {pricing.plans.map((plan, index) => {
            const displayMonthly = isYearly
              ? Math.round(plan.monthlyPrice * (1 - pricing.annualDiscount))
              : plan.monthlyPrice;

            return (
              <Reveal key={plan.id} delayMs={index * 60} className="h-full">
                <article
                  className={`relative flex h-full flex-col rounded-[26px] p-7 transition-all duration-200 sm:p-8 ${
                    plan.highlight
                      ? "on-dark border-2 border-tomato bg-ink text-cream shadow-[0_28px_56px_-18px_rgba(20,20,20,0.34)] lg:-translate-y-2"
                      : "border border-ink/12 bg-white/75 text-ink shadow-[0_12px_32px_-16px_rgba(20,20,20,0.08)] hover:-translate-y-1 hover:border-ink/25"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={`font-display text-[22px] font-extrabold tracking-[-0.025em] ${
                        plan.highlight ? "text-cream" : "text-ink"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="rounded-full bg-mustard px-3 py-1 text-[12px] font-bold text-ink whitespace-nowrap">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-3 text-[15px] leading-[1.5] ${
                      plan.highlight ? "text-ink-on-dark-muted" : "text-ink-muted"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span
                      className={`font-display text-[32px] font-black tracking-[-0.04em] tabular-nums sm:text-[36px] ${
                        plan.highlight ? "text-cream" : "text-ink"
                      }`}
                    >
                      {formatKzt(displayMonthly)}
                    </span>
                    <span
                      className={`text-[15px] font-medium ${
                        plan.highlight
                          ? "text-ink-on-dark-muted"
                          : "text-ink-muted"
                      }`}
                    >
                      /мес
                    </span>
                  </div>

                  {isYearly ? (
                    <p
                      className={`mt-1.5 text-[13.5px] font-medium tabular-nums ${
                        plan.highlight ? "text-mustard" : "text-tomato-text"
                      }`}
                    >
                      Вместо {formatKzt(plan.monthlyPrice)}/мес при оплате за год
                    </p>
                  ) : (
                    <p
                      className={`mt-1.5 text-[13.5px] ${
                        plan.highlight
                          ? "text-ink-on-dark-muted"
                          : "text-ink-muted"
                      }`}
                    >
                      + {formatKzt(pricing.setupFee)} разовое внедрение
                    </p>
                  )}

                  <ul
                    className={`mt-7 flex-1 space-y-3 border-t pt-6 text-[15.5px] ${
                      plan.highlight
                        ? "border-cream/12 text-cream/90"
                        : "border-ink/10 text-ink/85"
                    }`}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <Check
                          className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                            plan.highlight
                              ? "text-mustard"
                              : "text-tomato-text"
                          }`}
                          strokeWidth={2.6}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/register"
                    className={`mt-8 inline-flex h-[54px] w-full items-center justify-center rounded-full text-[15.5px] font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                      plan.highlight
                        ? "bg-tomato text-ink hover:bg-[#ff5e40]"
                        : "border border-ink/20 bg-cream text-ink hover:border-ink hover:bg-paper"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center text-[14px] text-ink-muted">
          Один тариф — без скрытых комиссий за каждый заказ. Отказаться можно в
          любой момент.
        </p>
      </div>
    </section>
  );
}
