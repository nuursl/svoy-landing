import { formatKzt } from "./site-config";

export const ORDER_STATUS_LABELS: Record<string, string> = {
  NEW: "Новый",
  PREPARING: "Готовится",
  DELIVERING: "В доставке",
  COMPLETED: "Завершён",
  CANCELLED: "Отменён",
};

export const ORDER_STATUS_STYLES: Record<string, string> = {
  NEW: "bg-mustard text-ink border-ink/10",
  PREPARING: "bg-tomato/20 text-tomato-text border-tomato/30",
  DELIVERING: "bg-ink text-cream border-ink",
  COMPLETED: "bg-emerald-100 text-emerald-900 border-emerald-200",
  CANCELLED: "bg-paper-deep text-ink-muted border-ink/15",
};

export const PAYMENT_LABELS: Record<string, string> = {
  KASPI: "Kaspi (перевод / QR)",
  CARD: "Картой курьеру / на точке",
  CASH: "Наличными",
};

export interface OrderCardPayload {
  orderNumber: number;
  tenantName: string;
  fulfillmentType: string;
  customerName: string;
  customerPhone: string;
  address?: string;
  comment?: string;
  paymentMethod: string;
  items: {
    name: string;
    quantity: number;
    unitPrice: number;
    modifiers: { name: string; priceDelta: number }[];
  }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export function formatOrderCardText(order: OrderCardPayload): string {
  const lines: string[] = [
    `Новый заказ #${order.orderNumber} — ${order.tenantName}`,
    order.fulfillmentType === "DELIVERY" ? "Получение: Доставка" : "Получение: Самовывоз",
    `Оплата: ${PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}`,
    "---",
  ];

  for (const item of order.items) {
    const modsTotal = item.modifiers.reduce((s, m) => s + m.priceDelta, 0);
    const lineSum = (item.unitPrice + modsTotal) * item.quantity;
    lines.push(`${item.quantity}× ${item.name} — ${formatKzt(lineSum)}`);
    if (item.modifiers.length > 0) {
      lines.push(
        `   + ${item.modifiers
          .map((m) => (m.priceDelta > 0 ? `${m.name} (+${m.priceDelta} ₸)` : m.name))
          .join(", ")}`
      );
    }
  }

  lines.push("---");
  if (order.deliveryFee > 0) {
    lines.push(`Подытог: ${formatKzt(order.subtotal)}`);
    lines.push(`Доставка: ${formatKzt(order.deliveryFee)}`);
  }
  lines.push(`Итого: ${formatKzt(order.total)}`);
  lines.push("---");
  lines.push(`Гость: ${order.customerName}`);
  lines.push(`Телефон: ${order.customerPhone}`);
  if (order.fulfillmentType === "DELIVERY" && order.address) {
    lines.push(`Адрес: ${order.address}`);
  }
  if (order.comment) {
    lines.push(`Комментарий: ${order.comment}`);
  }
  return lines.join("\n");
}
