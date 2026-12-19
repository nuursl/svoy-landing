"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, ShoppingBag } from "lucide-react";
import { formatDateTimeRu, formatKzt } from "@/lib/site-config";
import { ORDER_STATUS_LABELS, ORDER_STATUS_STYLES } from "@/lib/order-format";
import {
  loadDemoOrders,
  resetDemoOrders,
  saveDemoOrders,
  type StaticOrder,
} from "@/lib/static-demo-store";

const STATUSES: StaticOrder["status"][] = [
  "NEW",
  "PREPARING",
  "DELIVERING",
  "COMPLETED",
  "CANCELLED",
];

export default function DemoCabinetPage() {
  const [orders, setOrders] = useState<StaticOrder[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOrders(loadDemoOrders());
    setReady(true);
  }, []);

  const changeStatus = (orderId: string, status: StaticOrder["status"]) => {
    const next = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    setOrders(next);
    saveDemoOrders(next);
  };

  const handleReset = () => {
    setOrders(resetDemoOrders());
  };

  const revenue = orders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((s, o) => s + o.total, 0);

  return (
    <div className="min-h-screen bg-cream pb-16">
      <div className="border-b border-ink/15 bg-mustard">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <p className="text-[13.5px] font-bold text-ink">
            Демо-кабинет «Гриль & Донер». Данные хранятся только в вашем браузере.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/25 bg-cream px-3.5 text-[13px] font-semibold text-ink hover:bg-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Сбросить демо
            </button>
            <Link
              href="/demo"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[13px] font-semibold text-cream hover:bg-ink-soft"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              К витрине демо
            </Link>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1200px] px-4 pt-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="heading-section text-ink">Кабинет владельца (демо)</h1>
            <p className="mt-2 text-[16px] text-ink-muted">
              Все заказы из{" "}
              <Link href="/demo" className="font-semibold text-tomato-text underline">
                /demo
              </Link>{" "}
              появляются здесь сразу.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex h-12 items-center rounded-full bg-tomato px-6 text-[14.5px] font-bold text-ink hover:bg-[#ff5e40]"
          >
            Подключить свой бизнес
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[22px] border border-ink/10 bg-white p-5">
            <p className="text-[13.5px] text-ink-muted">Заказов в демо</p>
            <p className="mt-1 font-display text-[30px] font-black tabular-nums text-ink">
              {ready ? orders.length : "—"}
            </p>
          </div>
          <div className="rounded-[22px] border border-ink/10 bg-white p-5">
            <p className="text-[13.5px] text-ink-muted">Выручка (без отмен)</p>
            <p className="mt-1 font-display text-[30px] font-black tabular-nums text-ink">
              {ready ? formatKzt(revenue) : "—"}
            </p>
          </div>
          <div className="rounded-[22px] border border-ink/10 bg-ink p-5 text-cream">
            <p className="text-[13.5px] text-ink-on-dark-muted">Комиссия агрегатора</p>
            <p className="mt-1 font-display text-[30px] font-black tabular-nums text-mustard">
              0 ₸
            </p>
          </div>
        </div>

        <section className="mt-8 space-y-4">
          {!ready ? (
            <div className="h-36 animate-pulse rounded-[22px] bg-paper" />
          ) : orders.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-ink/20 bg-paper/40 p-10 text-center">
              <ShoppingBag className="mx-auto h-8 w-8 text-ink-muted/60" />
              <p className="mt-3 text-[16px] text-ink-muted">
                Заказов пока нет — оформите тестовый заказ в витрине.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <article key={order.id} className="rounded-[22px] border border-ink/12 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/demo/order/?id=${encodeURIComponent(order.id)}`}
                        className="font-display text-[19px] font-extrabold text-ink hover:text-tomato-text"
                      >
                        #{order.orderNumber}
                      </Link>
                      <span
                        className={`rounded-full border px-3 py-0.5 text-[12.5px] font-bold ${
                          ORDER_STATUS_STYLES[order.status] || "bg-paper text-ink"
                        }`}
                      >
                        {ORDER_STATUS_LABELS[order.status]}
                      </span>
                      <span className="text-[13px] text-ink-muted">
                        {formatDateTimeRu(order.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14.5px] text-ink-muted">
                      {order.customerName} · {order.customerPhone} ·{" "}
                      {order.fulfillmentType === "DELIVERY" ? order.address || "Доставка" : "Самовывоз"}
                    </p>
                  </div>
                  <p className="font-display text-[20px] font-black tabular-nums text-ink">
                    {formatKzt(order.total)}
                  </p>
                </div>

                <p className="mt-3 text-[14px] text-ink/85">
                  {order.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => changeStatus(order.id, st)}
                      className={`h-9 rounded-full border px-3.5 text-[12.5px] font-semibold ${
                        order.status === st
                          ? "border-ink bg-ink text-cream"
                          : "border-ink/15 bg-paper text-ink hover:bg-mustard"
                      }`}
                    >
                      {ORDER_STATUS_LABELS[st]}
                    </button>
                  ))}
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}
