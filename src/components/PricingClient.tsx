"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SITE_CONFIG, formatKzt } from "@/lib/site-config";
import { Reveal } from "./Reveal";

export function PricingClient() {
  const [billing, setBilling] = useState<"month" | "year">("month");
  const { pricing } = SITE_CONFIG;
  const isYearly = billing === "year";

  return (
    <section id="pricing" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-[680px]">
            <h2 className="heading-section text-balance text-ink">
              Прозрачная подписка. Без процента с заказов.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.55] text-ink-muted sm:text-[17.5px]">
              Внедрение под ключ {formatKzt(pricing.setupFee)}. При оплате за год −15%.
            </p>
          </Reveal>

          <Reveal delayMs={50}>
            <div
              className="inline-flex items-center rounded-full border border-ink/15 bg-paper p-1"
              role="group"
              aria-label="Период оплаты"
            >
              <button
                type="button"
                onClick={() => setBilling("month")}
                aria-pressed={!isYearly}
                className={`h-10 rounded-full px-5 text-[14px] font-semibold transition-colors ${
                  !isYearly ? "bg-ink text-cream" : "text-ink-muted hover:text-ink"
                }`}
              >
                Месяц
              </button>
              <button
                type="button"
                onClick={() => setBilling("year")}
                aria-pressed={isYearly}
                className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-semibold transition-colors ${
                  isYearly ? "bg-ink text-cream" : "text-ink-muted hover:text-ink"
                }`}
              >
                Год
                <span className="rounded-full bg-mustard px-2 py-0.5 text-[11px] font-bold text-ink">
                  −15%
                </span>
              </button>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
          {pricing.plans.map((plan, index) => {
            const displayMonthly = isYearly
              ? Math.round(plan.monthlyPrice * (1 - pricing.annualDiscount))
              : plan.monthlyPrice;

            return (
              <Reveal key={plan.id} delayMs={index * 45} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[24px] p-7 sm:p-8 ${
                    plan.highlight
                      ? "on-dark border-2 border-tomato bg-ink text-cream"
                      : "border border-ink/12 bg-white text-ink"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={`font-display text-[21px] font-extrabold tracking-[-0.025em] ${
                        plan.highlight ? "text-cream" : "text-ink"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="rounded-full bg-mustard px-3 py-1 text-[11.5px] font-bold text-ink whitespace-nowrap">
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

                  <div className="mt-6 flex flex-wrap items-baseline gap-x-2">
                    <span
                      className={`font-display text-[32px] font-black tracking-[-0.04em] tabular-nums ${
                        plan.highlight ? "text-cream" : "text-ink"
                      }`}
                    >
                      {formatKzt(displayMonthly)}
                    </span>
                    <span
                      className={`text-[14.5px] font-medium ${
                        plan.highlight ? "text-ink-on-dark-muted" : "text-ink-muted"
                      }`}
                    >
                      /мес
                    </span>
                  </div>

                  <p
                    className={`mt-1.5 text-[13px] font-medium tabular-nums ${
                      isYearly
                        ? plan.highlight
                          ? "text-mustard"
                          : "text-tomato-text"
                        : plan.highlight
                          ? "text-ink-on-dark-muted"
                          : "text-ink-muted"
                    }`}
                  >
                    {isYearly
                      ? `Вместо ${formatKzt(plan.monthlyPrice)}/мес при оплате за год`
                      : `+ ${formatKzt(pricing.setupFee)} разовое внедрение`}
                  </p>

                  <ul
                    className={`mt-6 flex-1 space-y-2.5 border-t pt-6 text-[15px] ${
                      plan.highlight
                        ? "border-cream/12 text-cream/90"
                        : "border-ink/10 text-ink/85"
                    }`}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlight ? "text-mustard" : "text-tomato-text"
                          }`}
                          strokeWidth={2.6}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#cta"
                    className={`mt-7 inline-flex h-12 w-full items-center justify-center rounded-full text-[15px] font-semibold transition-colors ${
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
      </div>
    </section>
  );
}
