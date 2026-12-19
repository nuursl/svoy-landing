import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Нет привязанного заведения." }, { status: 404 });

  const tenantId = ctx.tenant.id;
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sevenDaysAgo = new Date(startOfToday.getTime() - 6 * 86_400_000);

  const [todayOrders, recentOrders, weekOrders, newGuestsCount, menuCount] = await Promise.all([
    db.order.findMany({
      where: { tenantId, createdAt: { gte: startOfToday }, status: { not: "CANCELLED" } },
      select: { total: true },
    }),
    db.order.findMany({
      where: { tenantId },
      include: { items: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    db.order.findMany({
      where: { tenantId, createdAt: { gte: sevenDaysAgo }, status: { not: "CANCELLED" } },
      select: { total: true, createdAt: true },
    }),
    db.guest.count({
      where: { tenantId, createdAt: { gte: sevenDaysAgo } },
    }),
    db.menuItem.count({
      where: { tenantId },
    }),
  ]);

  const todayCount = todayOrders.length;
  const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
  const avgCheck = todayCount > 0 ? Math.round(todayRevenue / todayCount) : 0;

  const dailyBuckets: { date: string; label: string; revenue: number; orders: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(startOfToday.getTime() - i * 86_400_000);
    const key = d.toISOString().slice(0, 10);
    const label = new Intl.DateTimeFormat("ru-RU", { weekday: "short" }).format(d);
    dailyBuckets.push({ date: key, label, revenue: 0, orders: 0 });
  }
  const bucketMap = new Map(dailyBuckets.map((b) => [b.date, b]));
  for (const o of weekOrders) {
    const key = o.createdAt.toISOString().slice(0, 10);
    const b = bucketMap.get(key);
    if (b) {
      b.revenue += o.total;
      b.orders += 1;
    }
  }

  return NextResponse.json({
    tenant: ctx.tenant,
    stats: {
      todayOrders: todayCount,
      todayRevenue,
      avgCheck,
      newGuests: newGuestsCount,
      menuCount,
    },
    chart: dailyBuckets,
    recentOrders,
  });
}
