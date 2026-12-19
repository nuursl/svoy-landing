"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { formatDateTimeRu, formatKzt } from "@/lib/site-config";
import { ORDER_STATUS_LABELS, ORDER_STATUS_STYLES } from "@/lib/order-format";

interface OverviewData {
  tenant: { name: string; slug: string; status: string };
  stats: {
    todayOrders: number;
    todayRevenue: number;
    avgCheck: number;
    newGuests: number;
    menuCount: number;
  };
  chart: { date: string; label: string; revenue: number; orders: number }[];
  recentOrders: {
    id: string;
    orderNumber: number;
    customerName: string;
    status: string;
    total: number;
    createdAt: string;
  }[];
}

export default function CabinetOverviewPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/cabinet/overview")
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || "Не удалось загрузить обзор");
        setData(json);
      })
      .catch((e) => setError(e.message));
  }, []);

  if (error) {
    return (
      <div className="rounded-[22px] border border-tomato/40 bg-tomato/10 p-6 text-tomato-text">
        {error}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 animate-pulse rounded-[22px] bg-paper" />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-[24px] bg-paper" />
      </div>
    );
  }

  const maxRev = Math.max(1000, ...data.chart.map((c) => c.revenue));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[26px] font-black tracking-[-0.03em] text-ink sm:text-[32px]">
            Обзор
          </h1>
          <p className="mt-1 text-[15px] text-ink-muted">
            Ваша витрина:{" "}
            <Link
              href={`/s/${encodeURIComponent(data.tenant.slug)}`}
              className="font-semibold text-tomato-text underline"
            >
              /s/{data.tenant.slug}
            </Link>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/cabinet/menu"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-tomato px-5 text-[14px] font-bold text-ink hover:bg-[#ff5e40]"
          >
            <Plus className="h-4 w-4" />
            Добавить блюдо
          </Link>
          <Link
            href="/cabinet/orders"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 bg-paper px-5 text-[14px] font-semibold text-ink hover:bg-mustard"
          >
            <ShoppingBag className="h-4 w-4" />
            Все заказы
          </Link>
        </div>
      </div>

      {/* 4 KPI */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-[22px] border border-ink/10 bg-white p-5">
          <p className="text-[13px] font-medium text-ink-muted">Заказы сегодня</p>
          <p className="mt-1 font-display text-[28px] font-black tabular-nums text-ink">
            {data.stats.todayOrders}
          </p>
        </div>
        <div className="rounded-[22px] border border-ink/10 bg-white p-5">
          <p className="text-[13px] font-medium text-ink-muted">Выручка сегодня</p>
          <p className="mt-1 font-display text-[24px] font-black tabular-nums text-ink sm:text-[26px]">
            {formatKzt(data.stats.todayRevenue)}
          </p>
        </div>
        <div className="rounded-[22px] border border-ink/10 bg-white p-5">
          <p className="text-[13px] font-medium text-ink-muted">Средний чек</p>
          <p className="mt-1 font-display text-[24px] font-black tabular-nums text-ink sm:text-[26px]">
            {formatKzt(data.stats.avgCheck)}
          </p>
        </div>
        <div className="rounded-[22px] border border-ink/10 bg-ink p-5 text-cream">
          <p className="text-[13px] text-ink-on-dark-muted">Новых гостей (7д)</p>
          <p className="mt-1 font-display text-[28px] font-black tabular-nums text-mustard">
            {data.stats.newGuests}
          </p>
        </div>
      </div>

      {/* График за 7 дней (лёгкий SVG без сторонних библиотек) */}
      <section className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-[18px] font-bold text-ink">
            Выручка за 7 дней
          </h2>
          <Link
            href="/cabinet/analytics"
            className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-tomato-text hover:underline"
          >
            Подробнее
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid h-[190px] grid-cols-7 items-end gap-2 sm:gap-4">
          {data.chart.map((bar) => {
            const pct = bar.revenue > 0 ? Math.max(8, (bar.revenue / maxRev) * 100) : 3;
            return (
              <div key={bar.date} className="flex h-full flex-col items-center justify-end gap-2">
                <span className="text-[10.5px] font-semibold tabular-nums text-ink-muted">
                  {bar.orders > 0 ? `${bar.orders} зак.` : ""}
                </span>
                <div
                  className={`w-full max-w-[54px] rounded-t-[10px] transition-all ${
                    bar.revenue > 0 ? "bg-tomato" : "bg-paper-deep"
                  }`}
                  style={{ height: `${pct}%` }}
                  title={`${bar.label}: ${formatKzt(bar.revenue)}`}
                />
                <span className="text-[12px] font-semibold capitalize text-ink-muted">
                  {bar.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Последние заказы */}
      <section className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[18px] font-bold text-ink">
            Последние заказы
          </h2>
          <Link
            href="/cabinet/orders"
            className="text-[13.5px] font-semibold text-tomato-text hover:underline"
          >
            Открыть список
          </Link>
        </div>

        {data.recentOrders.length === 0 ? (
          <div className="mt-5 rounded-[18px] border border-dashed border-ink/20 bg-paper/40 p-8 text-center">
            <UtensilsCrossed className="mx-auto h-7 w-7 text-ink-muted/60" />
            <p className="mt-2.5 text-[15px] text-ink-muted">
              Пока нет заказов. Добавьте блюда в меню ({data.stats.menuCount} шт.) и поделитесь
              ссылкой <span className="font-semibold text-ink">/s/{data.tenant.slug}</span>.
            </p>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-ink/10">
            {data.recentOrders.map((o) => (
              <div
                key={o.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-[15px] font-extrabold text-ink">
                    #{o.orderNumber}
                  </span>
                  <div>
                    <p className="text-[14.5px] font-semibold text-ink">{o.customerName}</p>
                    <p className="text-[12.5px] text-ink-muted">
                      {formatDateTimeRu(o.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[12px] font-bold ${
                      ORDER_STATUS_STYLES[o.status] || "bg-paper text-ink"
                    }`}
                  >
                    {ORDER_STATUS_LABELS[o.status] || o.status}
                  </span>
                  <span className="font-display text-[15px] font-bold tabular-nums text-ink">
                    {formatKzt(o.total)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
