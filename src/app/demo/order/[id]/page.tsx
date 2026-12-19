import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { DEMO_TENANT_SLUG } from "@/lib/demo-data";
import { formatOrderCardText } from "@/lib/order-format";
import { OrderConfirmationView } from "@/components/OrderConfirmationView";

export const dynamic = "force-dynamic";

export default async function DemoOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tenant = await db.tenant.findUnique({ where: { slug: DEMO_TENANT_SLUG } });
  if (!tenant) notFound();

  const order = await db.order.findFirst({
    where: { id, tenantId: tenant.id },
    include: { items: true },
  });
  if (!order) notFound();

  const ticketText = formatOrderCardText({
    orderNumber: order.orderNumber,
    tenantName: tenant.name,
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
      tenantName={tenant.name}
    />
  );
}
