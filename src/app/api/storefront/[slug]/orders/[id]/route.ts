import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string; id: string }> }
) {
  const { slug, id } = await params;
  const tenant = await db.tenant.findUnique({ where: { slug } });
  if (!tenant) {
    return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });
  }

  const order = await db.order.findFirst({
    where: { id, tenantId: tenant.id },
    include: { items: true },
  });
  if (!order) {
    return NextResponse.json({ error: "Заказ не найден" }, { status: 404 });
  }

  return NextResponse.json({ order, tenant });
}
