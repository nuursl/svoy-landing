"use client";

import { useMemo, useState } from "react";
import {
  Check,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShoppingBag,
} from "lucide-react";
import { SITE_CONFIG, formatKzt } from "@/lib/site-config";
import { Reveal } from "./Reveal";

type CategoryId = "all" | "doners" | "burgers" | "sides";

interface DemoDish {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  price: number;
  weight: string;
  image: string;
  note: string;
}

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "doners", label: "Донеры" },
  { id: "burgers", label: "Бургеры" },
  { id: "sides", label: "Закуски" },
];

const DEMO_DISHES: DemoDish[] = [
  {
    id: "doner-beef",
    name: "Донер говядина",
    category: "doners",
    price: 2800,
    weight: "390 г",
    image: "/images/hero-doner.jpg",
    note: "Без лука / острый соус",
  },
  {
    id: "double-smash",
    name: "Двойной смэш",
    category: "burgers",
    price: 3600,
    weight: "340 г",
    image: "/images/menu-burger.jpg",
    note: "Двойной чеддер, халапеньо",
  },
  {
    id: "shawarma-chicken",
    name: "Шаурма с курицей",
    category: "doners",
    price: 2400,
    weight: "370 г",
    image: "/images/menu-shawarma.jpg",
    note: "Гриль-лаваш, чесночный",
  },
  {
    id: "fries",
    name: "Картофель фри",
    category: "sides",
    price: 1200,
    weight: "180 г",
    image: "/images/menu-fries.jpg",
    note: "Паприка, 2 соуса",
  },
  {
    id: "iced-tea",
    name: "Айс-ти цитрус",
    category: "sides",
    price: 900,
    weight: "400 мл",
    image: "/images/menu-drink.jpg",
    note: "Домашний, со льдом",
  },
];

const BULLETS = [
  "Меню с фото и модификаторами",
  "Корзина и оформление за 1 минуту",
  "Заказ сразу в WhatsApp и Telegram",
] as const;

export function DemoSection() {
  const [category, setCategory] = useState<CategoryId>("all");
  const [viewMode, setViewMode] = useState<"menu" | "ticket">("menu");
  const [cart, setCart] = useState<Record<string, number>>({
    "doner-beef": 1,
    "double-smash": 1,
    fries: 1,
  });

  const visibleDishes = useMemo(
    () =>
      category === "all"
        ? DEMO_DISHES
        : DEMO_DISHES.filter((d) => d.category === category),
    [category]
  );

  const { itemCount, subtotal, selectedLines } = useMemo(() => {
    let count = 0;
    let total = 0;
    const lines: { dish: DemoDish; qty: number }[] = [];
    for (const dish of DEMO_DISHES) {
      const qty = cart[dish.id] ?? 0;
      if (qty > 0) {
        count += qty;
        total += dish.price * qty;
        lines.push({ dish, qty });
      }
    }
    return { itemCount: count, subtotal: total, selectedLines: lines };
  }, [cart]);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const deliveryFee = subtotal > 0 ? 800 : 0;
  const grandTotal = subtotal + deliveryFee;

  return (
    <section
      id="demo"
      className="overflow-x-clip bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Слева: интерактивный телефон с меню, корзиной и превью WhatsApp */}
        <Reveal className="order-2 lg:order-1 lg:col-span-5">
          <div className="relative mx-auto max-w-[356px]">
            {/* Мягкая рамка-акцент */}
            <div
              className="absolute -inset-3 -z-0 rotate-[2deg] rounded-[46px] bg-paper-deep"
              aria-hidden="true"
            />

            <div className="relative z-10 overflow-hidden rounded-[40px] border-[8px] border-ink bg-cream shadow-[0_32px_68px_-18px_rgba(20,20,20,0.34)]">
              {/* Верхний вырез */}
              <div className="flex items-center justify-between bg-ink px-5 pt-2.5 pb-2 text-[11px] font-medium text-cream/80">
                <span>19:42</span>
                <span className="h-3.5 w-16 rounded-full bg-cream/15" />
                <span>5G</span>
              </div>

              {/* Шапка магазина внутри телефона */}
              <div className="border-b border-ink/10 bg-cream px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-[13px] font-black tracking-[-0.03em] text-ink">
                      ГРИЛЬ&nbsp;&amp;&nbsp;ДОНЕР
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      Алматы · доставка 35 мин
                    </p>
                  </div>
                  <div
                    className="inline-flex rounded-full border border-ink/15 bg-paper p-0.5 text-[11px] font-semibold"
                    role="tablist"
                    aria-label="Режим демонстрации"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "menu"}
                      onClick={() => setViewMode("menu")}
                      className={`rounded-full px-2.5 py-1 transition-colors ${
                        viewMode === "menu"
                          ? "bg-ink text-cream"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      Меню
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "ticket"}
                      onClick={() => setViewMode("ticket")}
                      className={`rounded-full px-2.5 py-1 transition-colors ${
                        viewMode === "ticket"
                          ? "bg-tomato text-ink"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      Чат
                    </button>
                  </div>
                </div>

                {viewMode === "menu" && (
                  <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                          category === cat.id
                            ? "bg-ink text-cream"
                            : "bg-paper text-ink-muted hover:text-ink"
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Контент телефона */}
              {viewMode === "menu" ? (
                <div className="h-[340px] space-y-2.5 overflow-y-auto bg-cream p-3">
                  {visibleDishes.map((dish) => {
                    const qty = cart[dish.id] ?? 0;
                    return (
                      <div
                        key={dish.id}
                        className="flex items-center gap-3 rounded-[16px] border border-ink/10 bg-white/85 p-2"
                      >
                        <img
                          src={dish.image}
                          alt={dish.name}
                          width={160}
                          height={160}
                          loading="lazy"
                          className="h-[62px] w-[62px] shrink-0 rounded-[12px] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-semibold text-ink">
                            {dish.name}
                          </p>
                          <p className="truncate text-[11px] text-ink-muted">
                            {dish.weight} · {dish.note}
                          </p>
                          <div className="mt-1.5 flex items-center justify-between">
                            <span className="text-[12.5px] font-bold tabular-nums text-ink">
                              {formatKzt(dish.price)}
                            </span>

                            {qty === 0 ? (
                              <button
                                type="button"
                                onClick={() => updateQty(dish.id, 1)}
                                className="inline-flex h-7 items-center gap-1 rounded-full bg-paper px-2.5 text-[11.5px] font-semibold text-ink transition-colors hover:bg-mustard"
                                aria-label={`Добавить ${dish.name}`}
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Добавить
                              </button>
                            ) : (
                              <div className="inline-flex items-center gap-1.5 rounded-full bg-ink px-1 py-0.5 text-cream">
                                <button
                                  type="button"
                                  onClick={() => updateQty(dish.id, -1)}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-cream/15"
                                  aria-label={`Убрать один ${dish.name}`}
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[14px] text-center text-[11.5px] font-bold tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(dish.id, 1)}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-cream/15"
                                  aria-label={`Добавить ещё ${dish.name}`}
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="h-[340px] space-y-3 overflow-y-auto bg-paper p-3.5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[10.5px] font-semibold text-cream">
                    <MessageCircle className="h-3 w-3 text-mustard" />
                    WhatsApp + <Send className="h-3 w-3 text-tomato-on-dark" />{" "}
                    Telegram
                  </div>

                  <div className="rounded-[18px] rounded-tl-[6px] border border-ink/10 bg-white p-3.5 text-[12px] leading-[1.5] text-ink shadow-sm">
                    <p className="font-bold text-ink">Новый заказ #1048</p>
                    <p className="mt-1 text-ink-muted">
                      Доставка · Kaspi перевод
                    </p>
                    <div className="ticket-divider my-2.5" />
                    {selectedLines.length > 0 ? (
                      <ul className="space-y-1">
                        {selectedLines.map(({ dish, qty }) => (
                          <li
                            key={dish.id}
                            className="flex justify-between gap-2 tabular-nums"
                          >
                            <span>
                              {qty}× {dish.name}
                            </span>
                            <span className="font-semibold">
                              {formatKzt(dish.price * qty)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-ink-muted">
                        Добавьте блюда на вкладке «Меню».
                      </p>
                    )}
                    <div className="ticket-divider my-2.5" />
                    <div className="flex justify-between text-ink-muted">
                      <span>Доставка</span>
                      <span className="tabular-nums">
                        {formatKzt(deliveryFee)}
                      </span>
                    </div>
                    <div className="mt-1 flex justify-between text-[13.5px] font-extrabold text-ink">
                      <span>Итого</span>
                      <span className="tabular-nums">
                        {formatKzt(grandTotal)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[11px] text-ink-muted">
                      Гость: Айдар · ул. Тимирязева, 37, кв. 12
                    </p>
                  </div>
                </div>
              )}

              {/* Нижняя кнопка корзины внутри телефона */}
              <div className="border-t border-ink/10 bg-cream p-3">
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((prev) => (prev === "menu" ? "ticket" : "menu"))
                  }
                  className="flex h-12 w-full items-center justify-between rounded-full bg-tomato px-4 text-[13px] font-bold text-ink transition-colors hover:bg-[#ff5e40]"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4" strokeWidth={2.3} />
                    {viewMode === "menu"
                      ? `В заказ (${itemCount})`
                      : "Вернуться в меню"}
                  </span>
                  <span className="tabular-nums">{formatKzt(grandTotal)}</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Справа: описание и кнопка демо */}
        <Reveal delayMs={90} className="order-1 lg:order-2 lg:col-span-7">
          <h2 className="heading-section max-w-[16ch] text-balance text-ink">
            Посмотрите, как гость делает заказ
          </h2>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.55] text-ink-muted sm:text-[17px]">
            Потыкайте телефон слева: добавьте блюда в корзину и переключитесь на
            «Чат» — увидите, какая карточка упадёт вам в WhatsApp и Telegram.
          </p>

          <ul className="mt-8 space-y-4">
            {BULLETS.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-3.5 text-[17px] font-medium text-ink sm:text-[18px]"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mustard text-ink">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={
                SITE_CONFIG.links.demoUrl === "#demo"
                  ? "#cta"
                  : SITE_CONFIG.links.demoUrl
              }
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-8 text-[16px] font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-soft active:translate-y-0"
            >
              Открыть демо
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="text-[14px] text-ink-muted">
              Без регистрации — покажем на вашем меню
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
