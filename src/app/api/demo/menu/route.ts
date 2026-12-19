import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { DEMO_TENANT_SLUG } from "@/lib/demo-data";
import { resetDemoTenant } from "@/lib/tenant-seed";

export const dynamic = "force-dynamic";

export async function GET() {
  let tenant = await db.tenant.findUnique({ where: { slug: DEMO_TENANT_SLUG } });
  if (!tenant) {
    tenant = await resetDemoTenant();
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
      instagram: tenant.instagram,
      hours: tenant.hours,
      deliveryEnabled: tenant.deliveryEnabled,
      pickupEnabled: tenant.pickupEnabled,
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
