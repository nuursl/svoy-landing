import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  const dateFilter = url.searchParams.get("date"); // YYYY-MM-DD

  const where: Record<string, unknown> = { tenantId: ctx.tenant.id };
  if (status && status !== "ALL") {
    where.status = status;
  }
  if (dateFilter && /^\d{4}-\d{2}-\d{2}$/.test(dateFilter)) {
    const start = new Date(`${dateFilter}T00:00:00`);
    const end = new Date(`${dateFilter}T23:59:59.999`);
    where.createdAt = { gte: start, lte: end };
  }

  const orders = await db.order.findMany({
    where,
    include: { items: true },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return NextResponse.json({ tenant: ctx.tenant, orders });
}
