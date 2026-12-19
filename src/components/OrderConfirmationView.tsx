import Link from "next/link";
import { ArrowLeft, CheckCircle2, LayoutDashboard, MessageCircle, Send } from "lucide-react";
import { formatDateTimeRu, formatKzt } from "@/lib/site-config";
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_STYLES,
  PAYMENT_LABELS,
} from "@/lib/order-format";

interface OrderConfirmationProps {
  isDemo: boolean;
  backHref: string;
  cabinetHref?: string;
  whatsappUrl?: string;
  ticketText: string;
  order: {
    id: string;
    orderNumber: number;
    status: string;
    fulfillmentType: string;
    paymentMethod: string;
    customerName: string;
    customerPhone: string;
    address: string;
    comment: string;
    subtotal: number;
    deliveryFee: number;
    total: number;
    createdAt: Date | string;
    items: {
      id: string;
      name: string;
      quantity: number;
      unitPrice: number;
      modifiersJson: string;
      lineTotal: number;
    }[];
  };
  tenantName: string;
}

export function OrderConfirmationView({
  isDemo,
  backHref,
  cabinetHref,
  whatsappUrl,
  ticketText,
  order,
  tenantName,
}: OrderConfirmationProps) {
  return (
    <main className="min-h-screen bg-cream px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[960px]">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Вернуться в меню
        </Link>

        {isDemo && (
          <div className="mt-4 rounded-[16px] border border-ink/15 bg-mustard px-4 py-3 text-[14px] font-bold text-ink">
            Это демо-заказ. Он сохранён во вкладке «Заказы» на /demo/ и НЕ отправлялся в реальный WhatsApp.
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-[28px] border border-ink/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mustard text-ink">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <div>
                  <h1 className="font-display text-[22px] font-black text-ink sm:text-[26px]">
                    Заказ #{order.orderNumber}
                  </h1>
                  <p className="text-[14px] text-ink-muted">
                    {tenantName} · {formatDateTimeRu(order.createdAt)}
                  </p>
                </div>
              </div>

              <span
                className={`rounded-full border px-3.5 py-1 text-[13px] font-bold ${
                  ORDER_STATUS_STYLES[order.status] || "bg-paper text-ink"
                }`}
              >
                {ORDER_STATUS_LABELS[order.status] || order.status}
              </span>
            </div>

            <div className="ticket-divider my-6" />

            <ul className="space-y-3">
              {order.items.map((item) => {
                let mods: { name: string; priceDelta: number }[] = [];
                try {
                  mods = JSON.parse(item.modifiersJson || "[]");
                } catch {
                  mods = [];
                }
                return (
                  <li key={item.id} className="flex justify-between gap-3 text-[15px]">
                    <div>
                      <p className="font-semibold text-ink">
                        {item.quantity}× {item.name}
                      </p>
                      {mods.length > 0 && (
                        <p className="text-[13px] text-ink-muted">
                          + {mods.map((m) => m.name).join(", ")}
                        </p>
                      )}
                    </div>
                    <span className="font-bold tabular-nums text-ink">
                      {formatKzt(item.lineTotal)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="ticket-divider my-6" />

            <div className="space-y-1.5 text-[15px]">
              <div className="flex justify-between text-ink-muted">
                <span>Подытог</span>
                <span className="tabular-nums">{formatKzt(order.subtotal)}</span>
              </div>
              {order.deliveryFee > 0 && (
                <div className="flex justify-between text-ink-muted">
                  <span>Доставка</span>
                  <span className="tabular-nums">{formatKzt(order.deliveryFee)}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 text-[20px] font-extrabold text-ink">
                <span>Итого</span>
                <span className="tabular-nums">{formatKzt(order.total)}</span>
              </div>
            </div>

            <div className="mt-6 rounded-[18px] bg-paper p-4 text-[14.5px] leading-relaxed text-ink">
              <p>
                <span className="font-semibold">Получение:</span>{" "}
                {order.fulfillmentType === "DELIVERY" ? "Доставка" : "Самовывоз"}
              </p>
              <p>
                <span className="font-semibold">Оплата:</span>{" "}
                {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}
              </p>
              <p>
                <span className="font-semibold">Гость:</span> {order.customerName} ({order.customerPhone})
              </p>
              {order.fulfillmentType === "DELIVERY" && order.address && (
                <p>
                  <span className="font-semibold">Адрес:</span> {order.address}
                </p>
              )}
              {order.comment && (
                <p>
                  <span className="font-semibold">Комментарий:</span> {order.comment}
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {isDemo && cabinetHref && (
                <Link
                  href={cabinetHref}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[14.5px] font-semibold text-cream hover:bg-ink-soft"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Открыть заказы
                </Link>
              )}
              {!isDemo && whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-tomato px-6 text-[14.5px] font-bold text-ink hover:bg-[#ff5e40]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Отправить чек в WhatsApp
                </a>
              )}
            </div>
          </section>

          <aside className="on-dark rounded-[28px] bg-ink p-6 text-cream sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 text-[14px] font-bold text-mustard">
              <MessageCircle className="h-4 w-4" />
              <Send className="h-4 w-4 text-tomato-on-dark" />
              Карточка для владельца
            </div>
            <p className="mt-2 text-[13.5px] text-ink-on-dark-muted">
              Так заказ приходит в WhatsApp и Telegram заведения:
            </p>
            <pre className="mt-4 whitespace-pre-wrap rounded-[18px] bg-ink-soft p-4 font-sans text-[13.5px] leading-[1.6] text-cream">
              {ticketText}
            </pre>
          </aside>
        </div>
      </div>
    </main>
  );
}
