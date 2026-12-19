import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { StorefrontApp } from "@/components/StorefrontApp";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tenant = await db.tenant.findUnique({ where: { slug } });
  if (!tenant) return { title: "Заведение не найдено" };
  return {
    title: `${tenant.name} — онлайн-меню и доставка`,
    description: tenant.description || `Закажите напрямую из ${tenant.name} (${tenant.city}).`,
  };
}

export default async function StorefrontPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tenant = await db.tenant.findUnique({ where: { slug } });
  if (!tenant || tenant.status === "SUSPENDED") notFound();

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
      mode={tenant.isDemo ? "demo" : "storefront"}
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
        isDemo: tenant.isDemo,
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
