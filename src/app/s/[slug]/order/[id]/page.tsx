import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { formatOrderCardText } from "@/lib/order-format";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { OrderConfirmationView } from "@/components/OrderConfirmationView";

export const dynamic = "force-dynamic";

export default async function StorefrontOrderPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;
  const tenant = await db.tenant.findUnique({ where: { slug } });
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
      isDemo={tenant.isDemo}
      backHref={`/s/${encodeURIComponent(tenant.slug)}`}
      cabinetHref={tenant.isDemo ? "/demo/cabinet" : undefined}
      whatsappUrl={buildWhatsAppUrl(ticketText, tenant.whatsapp || tenant.phone)}
      ticketText={ticketText}
      order={order}
      tenantName={tenant.name}
    />
  );
}
