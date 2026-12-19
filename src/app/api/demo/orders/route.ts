import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { DEMO_TENANT_SLUG } from "@/lib/demo-data";
import { resetDemoTenant } from "@/lib/tenant-seed";
import { createOrderForTenant } from "@/lib/order-service";
import { createOrderSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  let tenant = await db.tenant.findUnique({ where: { slug: DEMO_TENANT_SLUG } });
  if (!tenant) tenant = await resetDemoTenant();

  const orders = await db.order.findMany({
    where: { tenantId: tenant.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  const guests = await db.guest.findMany({
    where: { tenantId: tenant.id },
    orderBy: { lastOrderAt: "desc" },
  });

  const items = await db.menuItem.findMany({
    where: { tenantId: tenant.id },
    orderBy: { sortOrder: "asc" },
  });

  return NextResponse.json({ tenant, orders, guests, items });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`demo-order:${ip}`, 20, 60_000 * 5);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Слишком много демо-заказов. Попробуйте через минуту." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON." }, { status: 400 });
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте данные заказа." },
      { status: 400 }
    );
  }

  let tenant = await db.tenant.findUnique({ where: { slug: DEMO_TENANT_SLUG } });
  if (!tenant) tenant = await resetDemoTenant();

  try {
    const res = await createOrderForTenant(tenant.id, parsed.data, "DEMO");
    return NextResponse.json(
      {
        id: res.order.id,
        orderNumber: res.order.orderNumber,
        total: res.order.total,
        status: res.order.status,
        ticketText: res.ticketText,
      },
      { status: 201 }
    );
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Не удалось оформить демо-заказ." },
      { status: 400 }
    );
  }
}
