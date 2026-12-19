"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { loadDemoOrders, type StaticOrder } from "@/lib/static-demo-store";
import { formatOrderCardText } from "@/lib/order-format";
import { OrderConfirmationView } from "@/components/OrderConfirmationView";

function DemoOrderContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [order, setOrder] = useState<StaticOrder | null | undefined>(undefined);

  useEffect(() => {
    const orders = loadDemoOrders();
    const found = id ? orders.find((o) => o.id === id) : orders[0];
    setOrder(found || null);
  }, [id]);

  if (order === undefined) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream text-ink-muted">
        Загружаем демо-заказ...
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-cream px-4 text-center">
        <h1 className="font-display text-[24px] font-black text-ink">Демо-заказ не найден</h1>
        <Link href="/demo" className="inline-flex h-12 items-center rounded-full bg-tomato px-6 font-bold text-ink">
          Вернуться в демо
        </Link>
      </main>
    );
  }

  const ticketText = formatOrderCardText({
    orderNumber: order.orderNumber,
    tenantName: order.tenantName,
    fulfillmentType: order.fulfillmentType,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    address: order.address,
    comment: order.comment,
    paymentMethod: order.paymentMethod,
    items: order.items.map((it) => ({
      name: it.name,
      quantity: it.quantity,
      unitPrice: it.unitPrice,
      modifiers: JSON.parse(it.modifiersJson || "[]"),
    })),
    subtotal: order.subtotal,
    deliveryFee: order.deliveryFee,
    total: order.total,
  });

  return (
    <OrderConfirmationView
      isDemo
      backHref="/demo"
      cabinetHref="/demo/cabinet"
      ticketText={ticketText}
      order={order}
      tenantName={order.tenantName}
    />
  );
}

export default function DemoOrderPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-cream text-ink-muted">
          Загрузка...
        </main>
      }
    >
      <DemoOrderContent />
    </Suspense>
  );
}
