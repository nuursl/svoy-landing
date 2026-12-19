import { db } from "./db";
import { normalizePhone } from "./auth";
import { formatOrderCardText } from "./order-format";
import { sendTelegramMessage } from "./notify";
import { buildWhatsAppUrl } from "./site-config";

export interface OrderCreateInput {
  customerName: string;
  customerPhone: string;
  fulfillmentType: "DELIVERY" | "PICKUP";
  address?: string;
  comment?: string;
  paymentMethod: "KASPI" | "CARD" | "CASH";
  items: {
    menuItemId: string;
    quantity: number;
    modifierIds?: string[];
  }[];
}

export async function createOrderForTenant(
  tenantId: string,
  input: OrderCreateInput,
  source: "WEB" | "DEMO" | "CASE"
) {
  const tenant = await db.tenant.findUnique({ where: { id: tenantId } });
  if (!tenant) {
    throw new Error("TENANT_NOT_FOUND");
  }

  if (input.fulfillmentType === "DELIVERY" && !tenant.deliveryEnabled) {
    throw new Error("Доставка для этого заведения сейчас отключена.");
  }
  if (input.fulfillmentType === "PICKUP" && !tenant.pickupEnabled) {
    throw new Error("Самовывоз для этого заведения сейчас отключён.");
  }
  if (input.fulfillmentType === "DELIVERY" && (!input.address || input.address.trim().length < 5)) {
    throw new Error("Укажите адрес доставки.");
  }

  const itemIds = [...new Set(input.items.map((i) => i.menuItemId))];
  const dbItems = await db.menuItem.findMany({
    where: {
      tenantId: tenant.id,
      id: { in: itemIds },
      available: true,
    },
    include: {
      modifierGroups: {
        include: { modifiers: true },
      },
    },
  });

  const dbItemMap = new Map(dbItems.map((i) => [i.id, i]));

  let subtotal = 0;
  const computedLines: {
    menuItemId: string;
    name: string;
    unitPrice: number;
    quantity: number;
    modifiers: { name: string; priceDelta: number }[];
    lineTotal: number;
  }[] = [];

  for (const line of input.items) {
    const dbItem = dbItemMap.get(line.menuItemId);
    if (!dbItem) {
      throw new Error("Одно из блюд недоступно или не найдено в меню.");
    }

    const allowedMods = new Map<string, { name: string; priceDelta: number; groupId: string }>();
    for (const grp of dbItem.modifierGroups) {
      for (const mod of grp.modifiers) {
        allowedMods.set(mod.id, {
          name: mod.name,
          priceDelta: mod.priceDelta,
          groupId: grp.id,
        });
      }
    }

    const selectedMods: { name: string; priceDelta: number }[] = [];
    const seen = new Set<string>();
    for (const modId of line.modifierIds || []) {
      if (seen.has(modId)) continue;
      seen.add(modId);
      const m = allowedMods.get(modId);
      if (m) {
        selectedMods.push({ name: m.name, priceDelta: m.priceDelta });
      }
    }

    const modsSum = selectedMods.reduce((s, m) => s + m.priceDelta, 0);
    const lineTotal = (dbItem.price + modsSum) * line.quantity;
    subtotal += lineTotal;

    computedLines.push({
      menuItemId: dbItem.id,
      name: dbItem.name,
      unitPrice: dbItem.price,
      quantity: line.quantity,
      modifiers: selectedMods,
      lineTotal,
    });
  }

  if (input.fulfillmentType === "DELIVERY" && subtotal < tenant.minOrder) {
    throw new Error(`Минимальная сумма доставки — ${tenant.minOrder} ₸.`);
  }

  const deliveryFee = input.fulfillmentType === "DELIVERY" ? tenant.deliveryFee : 0;
  const total = subtotal + deliveryFee;
  const normalizedPhone = normalizePhone(input.customerPhone);

  const lastOrder = await db.order.findFirst({
    where: { tenantId: tenant.id },
    orderBy: { orderNumber: "desc" },
    select: { orderNumber: true },
  });
  const nextNumber = Math.max(1000, lastOrder?.orderNumber ?? 1000) + 1;

  const result = await db.$transaction(async (tx) => {
    const existingGuest = await tx.guest.findUnique({
      where: {
        tenantId_phone: {
          tenantId: tenant.id,
          phone: normalizedPhone,
        },
      },
    });

    const guest = existingGuest
      ? await tx.guest.update({
          where: { id: existingGuest.id },
          data: {
            name: input.customerName,
            orderCount: { increment: 1 },
            totalSpent: { increment: total },
            lastOrderAt: new Date(),
          },
        })
      : await tx.guest.create({
          data: {
            tenantId: tenant.id,
            name: input.customerName,
            phone: normalizedPhone,
            orderCount: 1,
            totalSpent: total,
            lastOrderAt: new Date(),
          },
        });

    const order = await tx.order.create({
      data: {
        orderNumber: nextNumber,
        tenantId: tenant.id,
        guestId: guest.id,
        customerName: input.customerName,
        customerPhone: normalizedPhone,
        fulfillmentType: input.fulfillmentType,
        address: input.fulfillmentType === "DELIVERY" ? input.address || "" : "",
        comment: input.comment || "",
        paymentMethod: input.paymentMethod,
        status: "NEW",
        subtotal,
        deliveryFee,
        total,
        source,
        items: {
          create: computedLines.map((l) => ({
            menuItemId: l.menuItemId,
            name: l.name,
            unitPrice: l.unitPrice,
            quantity: l.quantity,
            modifiersJson: JSON.stringify(l.modifiers),
            lineTotal: l.lineTotal,
          })),
        },
      },
      include: { items: true },
    });

    return order;
  });

  const ticketText = formatOrderCardText({
    orderNumber: result.orderNumber,
    tenantName: tenant.name,
    fulfillmentType: result.fulfillmentType,
    customerName: result.customerName,
    customerPhone: result.customerPhone,
    address: result.address,
    comment: result.comment,
    paymentMethod: result.paymentMethod,
    items: computedLines,
    subtotal: result.subtotal,
    deliveryFee: result.deliveryFee,
    total: result.total,
  });

  const whatsappUrl = buildWhatsAppUrl(ticketText, tenant.whatsapp || tenant.phone);

  // Реальному заведению шлём Telegram, если задан токен; демо в реальные мессенджеры НЕ отправляем!
  let notified = false;
  if (!tenant.isDemo) {
    const tg = await sendTelegramMessage(ticketText, tenant.telegramChatId || null);
    notified = tg.sent;
  }

  return {
    order: result,
    ticketText,
    whatsappUrl,
    notified,
    tenantSlug: tenant.slug,
    tenantName: tenant.name,
  };
}
