import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function HeroSection() {
  const { hero } = SITE_CONFIG;

  return (
    <section
      id="top"
      className="bg-cream pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-10 lg:pb-14"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-tomato" aria-hidden="true" />
            {hero.badge}
          </p>

          <h1 className="heading-hero mt-5 max-w-[14ch] text-balance text-ink">
            {hero.title}
          </h1>

          <p className="mt-5 max-w-[50ch] text-[17px] leading-[1.55] text-ink-muted sm:text-[18.5px]">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/demo/"
              className="inline-flex h-[54px] items-center justify-center gap-2 rounded-full bg-tomato px-8 text-[16px] font-semibold text-ink transition-colors hover:bg-[#ff5e40]"
            >
              {hero.primaryCta}
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Link>
            <a
              href="#cta"
              className="inline-flex h-[54px] items-center justify-center rounded-full border border-ink/20 bg-cream px-8 text-[16px] font-semibold text-ink transition-colors hover:border-ink hover:bg-paper"
            >
              {hero.secondaryCta}
            </a>
          </div>

          <ul
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium text-ink/80"
            aria-label="Ключевые условия"
          >
            <li className="inline-flex items-center gap-2">
              <span
                className="pulse-badge-dot inline-block h-2 w-2 rounded-full bg-tomato"
                aria-hidden="true"
              />
              <span className="font-semibold text-ink">{hero.microProof[0]}</span>
            </li>
            <li className="text-ink/25" aria-hidden="true">·</li>
            <li>{hero.microProof[1]}</li>
            <li className="text-ink/25" aria-hidden="true">·</li>
            <li>{hero.microProof[2]}</li>
          </ul>
        </div>

        {/* Минималистичная фуд-карточка справа без визуального шума */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[24px] border border-ink/10 bg-white">
            <div className="relative">
              <img
                src="/images/hero-doner.jpg"
                alt="Сочный донер с говядиной на крафт-бумаге"
                width={900}
                height={1000}
                fetchPriority="high"
                className="aspect-[4/3.6] w-full object-cover object-center sm:aspect-[4/3.3] lg:aspect-[4/3.5]"
              />
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[14px] font-semibold text-ink">
                    {hero.floatingOrder.title} · {hero.floatingOrder.time}
                  </p>
                  <p className="mt-0.5 text-[13px] text-ink-muted">
                    {hero.floatingOrder.items}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-mustard px-2.5 py-1 text-[11.5px] font-bold text-ink">
                  {hero.floatingOrder.type}
                </span>
              </div>

              <div className="ticket-divider my-3" />

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[12.5px] text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 text-tomato-text" aria-hidden="true" />
                  ул. Абая, 44 · 0% комиссии
                </span>
                <span className="font-display text-[17px] font-black tabular-nums text-ink">
                  {hero.floatingOrder.amount}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
