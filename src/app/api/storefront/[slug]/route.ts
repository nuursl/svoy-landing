import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const tenant = await db.tenant.findUnique({ where: { slug } });
  if (!tenant || tenant.status === "SUSPENDED") {
    return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });
  }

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

  return NextResponse.json({
    tenant: {
      id: tenant.id,
      slug: tenant.slug,
      name: tenant.name,
      city: tenant.city,
      address: tenant.address,
      phone: tenant.phone,
      whatsapp: tenant.whatsapp,
      instagram: tenant.instagram,
      cuisine: tenant.cuisine,
      description: tenant.description,
      hours: tenant.hours,
      deliveryEnabled: tenant.deliveryEnabled,
      pickupEnabled: tenant.pickupEnabled,
      deliveryZones: JSON.parse(tenant.deliveryZones || "[]"),
      minOrder: tenant.minOrder,
      deliveryFee: tenant.deliveryFee,
      avgPrepMinutes: tenant.avgPrepMinutes,
      paymentMethods: JSON.parse(tenant.paymentMethods || "[]"),
      isDemo: tenant.isDemo,
    },
    categories,
    items,
  });
}
