import type { Metadata } from "next";
import { db } from "@/lib/db";
import { DEMO_TENANT_SLUG } from "@/lib/demo-data";
import { resetDemoTenant } from "@/lib/tenant-seed";
import { StorefrontApp } from "@/components/StorefrontApp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Живое демо — Гриль & Донер",
  description:
    "Попробуйте, как работает свой канал заказов СВОЙ: меню с модификаторами, корзина, оформление заказа и демо-кабинет владельца.",
  alternates: { canonical: "/demo" },
};

export default async function DemoPage() {
  let tenant = await db.tenant.findUnique({ where: { slug: DEMO_TENANT_SLUG } });
  if (!tenant) tenant = await resetDemoTenant();

  const [categories, items] = await Promise.all([
    db.category.findMany({
      where: { tenantId: tenant.id },
      orderBy: { sortOrder: "asc" },
    }),
    db.menuItem.findMany({
      where: { tenantId: tenant.id },
      include: {
        modifierGroups: {
          orderBy: { sortOrder: "asc" },
          include: { modifiers: { orderBy: { sortOrder: "asc" } } },
        },
      },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  return (
    <StorefrontApp
      mode="demo"
      tenant={{
        id: tenant.id,
        slug: tenant.slug,
        name: tenant.name,
        city: tenant.city,
        address: tenant.address,
        phone: tenant.phone,
        whatsapp: tenant.whatsapp,
        instagram: tenant.instagram,
        hours: tenant.hours,
        deliveryEnabled: tenant.deliveryEnabled,
        pickupEnabled: tenant.pickupEnabled,
        minOrder: tenant.minOrder,
        deliveryFee: tenant.deliveryFee,
        avgPrepMinutes: tenant.avgPrepMinutes,
        paymentMethods: JSON.parse(tenant.paymentMethods || "[]"),
        isDemo: true,
      }}
      categories={categories.map((c) => ({ id: c.id, name: c.name }))}
      items={items.map((i) => ({
        id: i.id,
        categoryId: i.categoryId,
        name: i.name,
        description: i.description,
        price: i.price,
        weight: i.weight,
        imageUrl: i.imageUrl,
        available: i.available,
        modifierGroups: i.modifierGroups.map((g) => ({
          id: g.id,
          name: g.name,
          required: g.required,
          multiSelect: g.multiSelect,
          modifiers: g.modifiers.map((m) => ({
            id: m.id,
            name: m.name,
            priceDelta: m.priceDelta,
          })),
        })),
      }))}
    />
  );
}
