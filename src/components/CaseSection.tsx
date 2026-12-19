import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Reveal } from "./Reveal";

export function CaseSection() {
  const { caseStudy } = SITE_CONFIG;

  return (
    <section id="case" className="border-y border-ink/10 bg-paper py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-ink/10 bg-cream lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <img
                src="/images/case-burger.jpg"
                alt="Заказ из бургерной: бургер и картофель фри в крафт-коробке"
                width={1024}
                height={768}
                loading="lazy"
                className="h-full min-h-[260px] w-full object-cover object-center sm:min-h-[360px]"
              />
              <span className="absolute top-4 left-4 rounded-full bg-mustard px-3 py-1 text-[12px] font-bold text-ink">
                {caseStudy.locationNote}
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
              <div>
                <h2 className="heading-section max-w-[16ch] text-balance text-ink">
                  {caseStudy.title}
                </h2>
                <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.55] text-ink-muted">
                  {caseStudy.text}
                </p>
              </div>

              <div className="mt-8">
                <div className="grid grid-cols-3 gap-4 border-y border-ink/12 py-5">
                  {caseStudy.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-[20px] font-black leading-none tracking-[-0.04em] text-tomato-text tabular-nums sm:text-[26px]">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-[13px] text-ink-muted sm:text-[14px]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={SITE_CONFIG.links.caseUrl}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-cream hover:bg-ink-soft"
                  >
                    {caseStudy.cta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={SITE_CONFIG.links.caseStorefrontUrl}
                    className="inline-flex h-12 items-center justify-center rounded-full border border-ink/20 bg-cream px-6 text-[15px] font-semibold text-ink hover:bg-mustard"
                  >
                    Открыть витрину
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
