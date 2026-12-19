import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const url = new URL(request.url);
  const days = url.searchParams.get("days") === "30" ? 30 : 7;
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (days - 1));

  const orders = await db.order.findMany({
    where: {
      tenantId: ctx.tenant.id,
      createdAt: { gte: start },
      status: { not: "CANCELLED" },
    },
    include: { items: true },
    orderBy: { createdAt: "asc" },
  });

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalOrders = orders.length;
  const avgCheck = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

  const dishTotals = new Map<string, { name: string; qty: number; revenue: number }>();
  const sourceTotals = new Map<string, number>();
  const dailyMap = new Map<string, { date: string; label: string; revenue: number; orders: number }>();

  for (let i = 0; i < days; i++) {
    const d = new Date(start.getTime() + i * 86_400_000);
    const key = d.toISOString().slice(0, 10);
    const label = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit" }).format(d);
    dailyMap.set(key, { date: key, label, revenue: 0, orders: 0 });
  }

  for (const o of orders) {
    const key = o.createdAt.toISOString().slice(0, 10);
    const day = dailyMap.get(key);
    if (day) {
      day.revenue += o.total;
      day.orders += 1;
    }

    sourceTotals.set(o.source, (sourceTotals.get(o.source) || 0) + 1);

    for (const item of o.items) {
      const prev = dishTotals.get(item.name) || { name: item.name, qty: 0, revenue: 0 };
      prev.qty += item.quantity;
      prev.revenue += item.lineTotal;
      dishTotals.set(item.name, prev);
    }
  }

  const topDishes = [...dishTotals.values()]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);

  const sources = [...sourceTotals.entries()].map(([source, count]) => ({ source, count }));

  return NextResponse.json({
    days,
    summary: { totalRevenue, totalOrders, avgCheck },
    series: [...dailyMap.values()],
    topDishes,
    sources,
  });
}
