import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Reveal } from "./Reveal";

export function CaseSection() {
  const { caseStudy } = SITE_CONFIG;

  return (
    <section
      id="case"
      className="border-y border-ink/10 bg-paper py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-ink/10 bg-cream shadow-[0_24px_60px_-24px_rgba(20,20,20,0.16)] lg:grid-cols-12">
            {/* Фото кейса */}
            <div className="relative lg:col-span-6">
              <img
                src="/images/case-burger.jpg"
                alt="Заказ из бургерной: двойной смэш-бургер и картофель фри в крафт-коробке"
                width={1024}
                height={768}
                loading="lazy"
                className="h-full min-h-[280px] w-full object-cover object-center sm:min-h-[380px]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/40 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute top-4 left-4 rounded-full bg-mustard px-3.5 py-1.5 text-[12.5px] font-bold text-ink">
                {caseStudy.locationNote}
              </span>
            </div>

            {/* Описание и 3 цифры */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <h2 className="heading-section max-w-[16ch] text-balance text-ink">
                  {caseStudy.title}
                </h2>
                <p className="mt-5 max-w-[46ch] text-[16.5px] leading-[1.58] text-ink-muted sm:text-[17.5px]">
                  {caseStudy.text}
                </p>
              </div>

              <div className="mt-9">
                <div className="grid grid-cols-3 gap-4 border-y border-ink/12 py-6 sm:gap-6">
                  {caseStudy.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-[22px] font-black leading-none tracking-[-0.04em] text-tomato-text tabular-nums sm:text-[28px] lg:text-[30px]">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-[13.5px] leading-snug text-ink-muted sm:text-[14.5px]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={SITE_CONFIG.links.caseUrl}
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-ink px-7 text-[15.5px] font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-soft"
                  >
                    {caseStudy.cta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_CONFIG.links.caseStorefrontUrl}
                    className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-ink/20 bg-paper px-6 text-[15px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-mustard"
                  >
                    Открыть витрину
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
