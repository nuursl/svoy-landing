"use client";

import { useEffect, useState } from "react";
import { formatKzt } from "@/lib/site-config";

interface AnalyticsData {
  days: number;
  summary: { totalRevenue: number; totalOrders: number; avgCheck: number };
  series: { date: string; label: string; revenue: number; orders: number }[];
  topDishes: { name: string; qty: number; revenue: number }[];
  sources: { source: string; count: number }[];
}

export default function CabinetAnalyticsPage() {
  const [days, setDays] = useState<7 | 30>(7);
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    setData(null);
    fetch(`/api/cabinet/analytics?days=${days}`)
      .then((r) => r.json())
      .then(setData);
  }, [days]);

  const maxRev = Math.max(1000, ...(data?.series.map((s) => s.revenue) || [1000]));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-[26px] font-black text-ink sm:text-[32px]">
          Аналитика
        </h1>
        <div className="inline-flex rounded-full border border-ink/15 bg-paper p-1">
          {[7, 30].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDays(d as 7 | 30)}
              className={`h-9 rounded-full px-4 text-[13.5px] font-semibold ${
                days === d ? "bg-ink text-cream" : "text-ink-muted hover:text-ink"
              }`}
            >
              {d} дней
            </button>
          ))}
        </div>
      </div>

      {!data ? (
        <div className="h-72 animate-pulse rounded-[24px] bg-paper" />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-[22px] border border-ink/10 bg-white p-5">
              <p className="text-[13.5px] text-ink-muted">Выручка ({data.days}д)</p>
              <p className="mt-1 font-display text-[28px] font-black tabular-nums text-ink">
                {formatKzt(data.summary.totalRevenue)}
              </p>
            </div>
            <div className="rounded-[22px] border border-ink/10 bg-white p-5">
              <p className="text-[13.5px] text-ink-muted">Заказов ({data.days}д)</p>
              <p className="mt-1 font-display text-[28px] font-black tabular-nums text-ink">
                {data.summary.totalOrders}
              </p>
            </div>
            <div className="rounded-[22px] border border-ink/10 bg-ink p-5 text-cream">
              <p className="text-[13.5px] text-ink-on-dark-muted">Средний чек</p>
              <p className="mt-1 font-display text-[28px] font-black tabular-nums text-mustard">
                {formatKzt(data.summary.avgCheck)}
              </p>
            </div>
          </div>

          <section className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
            <h2 className="font-display text-[17px] font-bold text-ink">
              Динамика выручки
            </h2>
            <div className="mt-6 flex h-[180px] items-end gap-1.5 overflow-x-auto sm:gap-2">
              {data.series.map((bar) => (
                <div
                  key={bar.date}
                  className="flex h-full min-w-[20px] flex-1 flex-col items-center justify-end gap-1.5"
                >
                  <div
                    className={`w-full rounded-t-[6px] ${
                      bar.revenue > 0 ? "bg-tomato" : "bg-paper-deep"
                    }`}
                    style={{
                      height: `${bar.revenue > 0 ? Math.max(8, (bar.revenue / maxRev) * 100) : 3}%`,
                    }}
                    title={`${bar.label}: ${formatKzt(bar.revenue)} (${bar.orders} зак.)`}
                  />
                  {data.days === 7 && (
                    <span className="text-[11px] font-medium text-ink-muted">
                      {bar.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <h2 className="font-display text-[17px] font-bold text-ink">Топ блюд</h2>
              {data.topDishes.length === 0 ? (
                <p className="mt-4 text-[14.5px] text-ink-muted">Пока нет данных о продажах.</p>
              ) : (
                <ul className="mt-4 divide-y divide-ink/10">
                  {data.topDishes.map((d) => (
                    <li key={d.name} className="flex items-center justify-between py-2.5 text-[14.5px]">
                      <span className="font-medium text-ink">
                        {d.name} <span className="text-ink-muted">×{d.qty}</span>
                      </span>
                      <span className="font-bold tabular-nums text-ink">
                        {formatKzt(d.revenue)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-[24px] border border-ink/10 bg-white p-5 sm:p-6">
              <h2 className="font-display text-[17px] font-bold text-ink">Источники</h2>
              {data.sources.length === 0 ? (
                <p className="mt-4 text-[14.5px] text-ink-muted">Пока нет заказов за период.</p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {data.sources.map((s) => (
                    <li
                      key={s.source}
                      className="flex items-center justify-between rounded-[14px] bg-paper px-4 py-3 text-[14.5px]"
                    >
                      <span className="font-semibold text-ink">{s.source}</span>
                      <span className="font-bold tabular-nums text-ink">{s.count}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
