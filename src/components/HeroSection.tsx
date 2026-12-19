import { Check, MapPin, ShoppingBag } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function HeroSection() {
  const { hero } = SITE_CONFIG;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Левая колонка: смысл за 5 секунд */}
        <div className="lg:col-span-7 lg:pr-6">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper px-4 py-2 text-[14px] font-medium text-ink">
            <span
              className="h-2 w-2 rounded-full bg-tomato"
              aria-hidden="true"
            />
            {hero.badge}
          </div>

          <h1 className="heading-hero max-w-[14ch] text-balance text-ink">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.55] text-ink-muted sm:text-[19px]">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/register"
              className="inline-flex h-14 items-center justify-center rounded-full bg-tomato px-8 text-[16px] font-semibold text-ink shadow-[0_12px_28px_-10px_rgba(255,75,43,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff5e40] active:translate-y-0 sm:h-[58px]"
            >
              {hero.primaryCta}
            </a>
            <a
              href="/demo"
              className="inline-flex h-14 items-center justify-center rounded-full border border-ink/20 bg-cream px-8 text-[16px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/40 hover:bg-paper active:translate-y-0 sm:h-[58px]"
            >
              {hero.secondaryCta}
            </a>
          </div>

          {/* Микро-доказательства под кнопками */}
          <ul
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px] font-medium text-ink/85 sm:text-[15px]"
            aria-label="Ключевые условия"
          >
            <li className="inline-flex items-center gap-2">
              <span
                className="pulse-badge-dot inline-block h-2.5 w-2.5 rounded-full bg-tomato"
                aria-hidden="true"
              />
              <span className="font-semibold text-ink">
                {hero.microProof[0]}
              </span>
            </li>
            <li className="text-ink/25" aria-hidden="true">
              ·
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Check
                className="h-4 w-4 text-tomato-text"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              {hero.microProof[1]}
            </li>
            <li className="text-ink/25" aria-hidden="true">
              ·
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Check
                className="h-4 w-4 text-tomato-text"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              {hero.microProof[2]}
            </li>
          </ul>
        </div>

        {/* Правая колонка: асимметричная фуд-композиция с чеком и телефоном */}
        <div className="relative lg:col-span-5 lg:-mr-6">
          <div className="relative mx-auto max-w-[440px] lg:ml-auto lg:mr-0 lg:max-w-[500px]">
            {/* Лёгкая горчичная подложка-ярлык под фото */}
            <div
              className="absolute -inset-3 -z-0 rotate-[-3deg] rounded-[32px] bg-mustard/80 sm:-inset-4"
              aria-hidden="true"
            />

            {/* Основное фото донера */}
            <div className="relative z-10 overflow-hidden rounded-[28px] border border-ink/10 bg-ink shadow-[0_30px_60px_-20px_rgba(20,20,20,0.35)] lg:rotate-[2deg]">
              <img
                src="/images/hero-doner.jpg"
                alt="Сочный донер с говядиной на гриле в тонкой лепёшке на крафт-бумаге"
                width={900}
                height={1200}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/4.6] w-full object-cover object-center sm:aspect-[3/3.6]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-cream sm:hidden">
                <span className="rounded-full bg-mustard px-3 py-1 text-[12px] font-bold text-ink">
                  0% комиссии
                </span>
                <span className="text-[13px] font-medium text-cream/90">
                  Свой сайт за 48 ч
                </span>
              </div>
            </div>

            {/* Плавающая карточка заказа — стилизована под живой чек */}
            <div
              className="relative z-20 -mt-6 mx-3 rounded-[22px] border border-ink/10 bg-cream p-4 shadow-[0_24px_56px_-12px_rgba(20,20,20,0.28)] sm:absolute sm:top-6 sm:-left-12 sm:mx-0 sm:mt-0 sm:w-[258px] sm:-rotate-[2.5deg] lg:-left-16"
              aria-label="Пример входящего заказа"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tomato text-ink">
                    <ShoppingBag className="h-4.5 w-4.5" strokeWidth={2.3} />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold leading-tight text-ink">
                      {hero.floatingOrder.title}
                    </p>
                    <p className="text-[12px] text-ink-muted">
                      {hero.floatingOrder.time}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-mustard px-2.5 py-1 text-[11px] font-bold text-ink">
                  {hero.floatingOrder.type}
                </span>
              </div>

              <div className="ticket-divider my-3" />

              <p className="text-[12.5px] leading-snug text-ink-muted">
                {hero.floatingOrder.items}
              </p>

              <div className="mt-2.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-ink-muted">
                  <MapPin className="h-3.5 w-3.5 text-tomato-text" />
                  ул. Абая, 44
                </span>
                <span className="font-display text-[17px] font-extrabold tabular-nums text-ink">
                  {hero.floatingOrder.amount}
                </span>
              </div>
            </div>

            {/* Компактный макет телефона с меню (выход за нижний край) */}
            <div
              className="relative z-20 mt-4 hidden w-[168px] overflow-hidden rounded-[26px] border-[5px] border-ink bg-cream shadow-[0_26px_54px_-12px_rgba(20,20,20,0.38)] sm:block sm:absolute sm:-right-3 sm:-bottom-8 lg:-right-5 lg:-bottom-10 lg:rotate-[-2deg]"
              aria-hidden="true"
            >
              <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-ink/15" />
              <div className="p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[9px] font-black uppercase text-ink">
                    Меню
                  </span>
                  <span className="h-2 w-2 rounded-full bg-tomato" />
                </div>

                <div className="mt-2 space-y-2">
                  <div className="overflow-hidden rounded-[12px] border border-ink/10 bg-white">
                    <img
                      src="/images/menu-burger.jpg"
                      alt=""
                      width={300}
                      height={300}
                      className="h-[72px] w-full object-cover"
                    />
                    <div className="flex items-center justify-between px-2 py-1.5">
                      <span className="text-[10px] font-semibold leading-tight text-ink">
                        Двойной смэш
                      </span>
                      <span className="text-[9.5px] font-bold tabular-nums text-tomato-text">
                        3 600 ₸
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-[10px] border border-ink/10 bg-paper/70 p-1.5">
                    <img
                      src="/images/menu-fries.jpg"
                      alt=""
                      width={120}
                      height={120}
                      className="h-8 w-8 shrink-0 rounded-[7px] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[9.5px] font-semibold text-ink">
                        Картофель фри
                      </p>
                      <p className="text-[9px] tabular-nums text-ink-muted">
                        1 200 ₸
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 flex h-7 items-center justify-center rounded-full bg-tomato text-[10px] font-bold text-ink">
                  Корзина · 4 800 ₸
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
