"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageCircle, Printer, ShoppingBag } from "lucide-react";
import { buildWhatsAppUrl, formatDateTimeRu, formatKzt } from "@/lib/site-config";
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_STYLES,
  PAYMENT_LABELS,
} from "@/lib/order-format";

interface OrderRow {
  id: string;
  orderNumber: number;
  customerName: string;
  customerPhone: string;
  fulfillmentType: string;
  address: string;
  comment: string;
  paymentMethod: string;
  status: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    unitPrice: number;
    modifiersJson: string;
    lineTotal: number;
  }[];
}

const STATUSES = ["ALL", "NEW", "PREPARING", "DELIVERING", "COMPLETED", "CANCELLED"] as const;

export default function CabinetOrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [dateFilter, setDateFilter] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tenantName, setTenantName] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (statusFilter !== "ALL") params.set("status", statusFilter);
    if (dateFilter) params.set("date", dateFilter);

    try {
      const res = await fetch(`/api/cabinet/orders?${params.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Ошибка загрузки заказов");
      setOrders(json.orders || []);
      setTenantName(json.tenant?.name || "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка сети");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, dateFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (orderId: string, status: string) => {
    const res = await fetch(`/api/cabinet/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-[26px] font-black text-ink sm:text-[32px]">
          Заказы
        </h1>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          aria-label="Фильтр по дате"
          className="h-11 rounded-full border border-ink/15 bg-white px-4 text-[14px] font-medium text-ink"
        />
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {STATUSES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`h-10 shrink-0 rounded-full px-4 text-[13.5px] font-semibold transition-colors ${
              statusFilter === st
                ? "bg-ink text-cream"
                : "border border-ink/15 bg-paper text-ink hover:bg-mustard"
            }`}
          >
            {st === "ALL" ? "Все" : ORDER_STATUS_LABELS[st]}
          </button>
        ))}
      </div>

      {error && (
        <p className="rounded-[14px] border border-tomato/40 bg-tomato/10 p-4 text-[14px] text-tomato-text">
          {error}
        </p>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-36 animate-pulse rounded-[22px] bg-paper" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-ink/20 bg-paper/40 p-10 text-center">
          <ShoppingBag className="mx-auto h-8 w-8 text-ink-muted/60" />
          <p className="mt-3 text-[15.5px] text-ink-muted">
            По выбранным фильтрам заказов пока нет.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const guestMsg = `Здравствуйте, ${order.customerName}! По вашему заказу #${order.orderNumber} в «${tenantName}» (${ORDER_STATUS_LABELS[order.status]}):`;
            return (
              <article
                key={order.id}
                className="rounded-[22px] border border-ink/12 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display text-[19px] font-black text-ink">
                        #{order.orderNumber}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-0.5 text-[12px] font-bold ${
                          ORDER_STATUS_STYLES[order.status] || "bg-paper text-ink"
                        }`}
                      >
                        {ORDER_STATUS_LABELS[order.status] || order.status}
                      </span>
                      <span className="text-[13px] text-ink-muted">
                        {formatDateTimeRu(order.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14.5px] font-medium text-ink">
                      {order.customerName} · {order.customerPhone}
                    </p>
                    <p className="text-[13.5px] text-ink-muted">
                      {order.fulfillmentType === "DELIVERY"
                        ? `Доставка: ${order.address}`
                        : "Самовывоз"}{" "}
                      · {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}
                    </p>
                    {order.comment && (
                      <p className="mt-1 text-[13.5px] text-ink/80">
                        Комментарий: {order.comment}
                      </p>
                    )}
                  </div>

                  <p className="font-display text-[22px] font-black tabular-nums text-ink">
                    {formatKzt(order.total)}
                  </p>
                </div>

                <ul className="ticket-divider mt-4 space-y-1.5 pt-3 text-[14.5px]">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between gap-3">
                      <span>
                        {item.quantity}× {item.name}
                      </span>
                      <span className="font-semibold tabular-nums">
                        {formatKzt(item.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(["NEW", "PREPARING", "DELIVERING", "COMPLETED", "CANCELLED"] as const).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => updateStatus(order.id, st)}
                          className={`h-9 rounded-full border px-3 text-[12.5px] font-semibold transition-colors ${
                            order.status === st
                              ? "border-ink bg-ink text-cream"
                              : "border-ink/15 bg-paper text-ink hover:bg-mustard"
                          }`}
                        >
                          {ORDER_STATUS_LABELS[st]}
                        </button>
                      )
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppUrl(guestMsg, order.customerPhone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-mustard px-4 text-[13px] font-bold text-ink hover:bg-tomato"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp гостю
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 text-[13px] font-semibold text-ink hover:bg-cream"
                    >
                      <Printer className="h-4 w-4" />
                      Чек
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
