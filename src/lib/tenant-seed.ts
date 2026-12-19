import { db } from "./db";
import {
  CASE_CATEGORIES,
  CASE_ITEMS,
  CASE_TENANT_SLUG,
  DEMO_CATEGORIES,
  DEMO_ITEMS,
  DEMO_TENANT_SLUG,
  type SeedItem,
} from "./demo-data";
import { SITE_CONFIG } from "./site-config";

async function populateMenu(
  tenantId: string,
  categoryNames: readonly string[],
  items: SeedItem[]
) {
  const catMap = new Map<string, string>();
  for (let i = 0; i < categoryNames.length; i++) {
    const cat = await db.category.create({
      data: {
        tenantId,
        name: categoryNames[i],
        sortOrder: i,
      },
    });
    catMap.set(categoryNames[i], cat.id);
  }

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const categoryId = catMap.get(item.categoryName);
    if (!categoryId) continue;

    const createdItem = await db.menuItem.create({
      data: {
        tenantId,
        categoryId,
        name: item.name,
        description: item.description,
        price: item.price,
        weight: item.weight,
        imageUrl: item.imageUrl,
        available: item.available ?? true,
        sortOrder: i,
      },
    });

    if (item.modifierGroups?.length) {
      for (let gIdx = 0; gIdx < item.modifierGroups.length; gIdx++) {
        const group = item.modifierGroups[gIdx];
        await db.modifierGroup.create({
          data: {
            tenantId,
            menuItemId: createdItem.id,
            name: group.name,
            required: group.required,
            multiSelect: group.multiSelect,
            sortOrder: gIdx,
            modifiers: {
              create: group.modifiers.map((m, mIdx) => ({
                name: m.name,
                priceDelta: m.priceDelta,
                sortOrder: mIdx,
              })),
            },
          },
        });
      }
    }
  }
}

export async function resetDemoTenant() {
  let tenant = await db.tenant.findUnique({ where: { slug: DEMO_TENANT_SLUG } });

  if (!tenant) {
    tenant = await db.tenant.create({
      data: {
        slug: DEMO_TENANT_SLUG,
        name: "Гриль & Донер",
        city: "Алматы",
        address: "ул. Абая, 44",
        phone: SITE_CONFIG.contacts.phoneDisplay,
        whatsapp: SITE_CONFIG.contacts.whatsappPhone,
        instagram: SITE_CONFIG.contacts.instagramHandle,
        cuisine: "Донеры и бургеры",
        description: "Интерактивное демо-заведение сервиса «СВОЙ». Заказы не отправляются в реальный WhatsApp.",
        hours: "10:00 – 23:30",
        deliveryEnabled: true,
        pickupEnabled: true,
        dineInEnabled: true,
        deliveryZones: JSON.stringify(["Центр (бесплатно от 6 000 ₸)", "Бостандыкский район", "Алмалинский район"]),
        minOrder: 2000,
        deliveryFee: 800,
        avgPrepMinutes: 35,
        paymentMethods: JSON.stringify(["KASPI", "CARD", "CASH"]),
        onboardingCompleted: true,
        status: "ACTIVE",
        isDemo: true,
      },
    });

    await db.subscription.upsert({
      where: { tenantId: tenant.id },
      update: {},
      create: {
        tenantId: tenant.id,
        plan: "PRO",
        status: "ACTIVE",
      },
    });
  } else {
    await db.order.deleteMany({ where: { tenantId: tenant.id } });
    await db.guest.deleteMany({ where: { tenantId: tenant.id } });
    await db.menuItem.deleteMany({ where: { tenantId: tenant.id } });
    await db.category.deleteMany({ where: { tenantId: tenant.id } });
  }

  await populateMenu(tenant.id, DEMO_CATEGORIES, DEMO_ITEMS);

  // Пара наглядных демо-заказов для демо-кабинета
  const now = Date.now();
  const sampleGuest = await db.guest.create({
    data: {
      tenantId: tenant.id,
      name: "Айдар (демо)",
      phone: "+7 701 000 00 11",
      orderCount: 2,
      totalSpent: 15200,
      lastOrderAt: new Date(now - 1000 * 60 * 35),
    },
  });

  await db.order.create({
    data: {
      orderNumber: 1001,
      tenantId: tenant.id,
      guestId: sampleGuest.id,
      customerName: "Айдар (демо)",
      customerPhone: "+7 701 000 00 11",
      fulfillmentType: "DELIVERY",
      address: "ул. Тимирязева, 37, кв. 12",
      comment: "Домофон 12#",
      paymentMethod: "KASPI",
      status: "PREPARING",
      subtotal: 7600,
      deliveryFee: 800,
      total: 8400,
      source: "DEMO",
      createdAt: new Date(now - 1000 * 60 * 35),
      items: {
        create: [
          {
            name: "Донер говядина",
            unitPrice: 2800,
            quantity: 1,
            modifiersJson: JSON.stringify([{ name: "Острый соус", priceDelta: 200 }]),
            lineTotal: 3000,
          },
          {
            name: "Двойной смэш",
            unitPrice: 3600,
            quantity: 1,
            modifiersJson: JSON.stringify([]),
            lineTotal: 3600,
          },
          {
            name: "Айс-ти цитрус",
            unitPrice: 900,
            quantity: 1,
            modifiersJson: JSON.stringify([]),
            lineTotal: 900,
          },
        ],
      },
    },
  });

  await db.order.create({
    data: {
      orderNumber: 1002,
      tenantId: tenant.id,
      guestId: sampleGuest.id,
      customerName: "Мадина (демо)",
      customerPhone: "+7 702 000 00 22",
      fulfillmentType: "PICKUP",
      address: "",
      comment: "Буду через 15 минут",
      paymentMethod: "CARD",
      status: "COMPLETED",
      subtotal: 6000,
      deliveryFee: 0,
      total: 6000,
      source: "DEMO",
      createdAt: new Date(now - 1000 * 60 * 180),
      items: {
        create: [
          {
            name: "Шаурма с курицей",
            unitPrice: 2400,
            quantity: 2,
            modifiersJson: JSON.stringify([]),
            lineTotal: 4800,
          },
          {
            name: "Картофель фри",
            unitPrice: 1200,
            quantity: 1,
            modifiersJson: JSON.stringify([]),
            lineTotal: 1200,
          },
        ],
      },
    },
  });

  return tenant;
}

export async function ensureCaseTenant() {
  const existing = await db.tenant.findUnique({ where: { slug: CASE_TENANT_SLUG } });
  if (existing) return existing;

  const tenant = await db.tenant.create({
    data: {
      slug: CASE_TENANT_SLUG,
      name: "Бургер на Районе",
      city: "Алматы",
      address: "г. Алматы (пример кейса)",
      phone: SITE_CONFIG.contacts.phoneDisplay,
      whatsapp: SITE_CONFIG.contacts.whatsappPhone,
      instagram: SITE_CONFIG.contacts.instagramHandle,
      cuisine: "Бургеры и комбо",
      description: "Витрина кейса «Бургер на Районе»: сайт собран за 2 часа, первая оплата — через 27 часов.",
      hours: "11:00 – 23:00",
      deliveryEnabled: true,
      pickupEnabled: true,
      dineInEnabled: false,
      deliveryZones: JSON.stringify(["По тарифу курьера", "Самовывоз бесплатно"]),
      minOrder: 1500,
      deliveryFee: 700,
      avgPrepMinutes: 30,
      paymentMethods: JSON.stringify(["KASPI", "CARD", "CASH"]),
      onboardingCompleted: true,
      status: "ACTIVE",
      isDemo: false,
    },
  });

  await db.subscription.create({
    data: {
      tenantId: tenant.id,
      plan: "START",
      status: "ACTIVE",
    },
  });

  await populateMenu(tenant.id, CASE_CATEGORIES, CASE_ITEMS);
  return tenant;
}
