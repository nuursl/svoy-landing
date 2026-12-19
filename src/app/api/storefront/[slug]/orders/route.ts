import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { CASE_TENANT_SLUG } from "@/lib/demo-data";
import { createOrderForTenant } from "@/lib/order-service";
import { createOrderSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const ip = getClientIp(request);
  const limit = checkRateLimit(`order:${slug}:${ip}`, 15, 60_000 * 5);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Слишком много заказов. Попробуйте чуть позже." },
      { status: 429 }
    );
  }

  const tenant = await db.tenant.findUnique({ where: { slug } });
  if (!tenant || tenant.status === "SUSPENDED") {
    return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте поля заказа." },
      { status: 400 }
    );
  }

  try {
    const source = tenant.isDemo ? "DEMO" : tenant.slug === CASE_TENANT_SLUG ? "CASE" : "WEB";
    const result = await createOrderForTenant(tenant.id, parsed.data, source);
    return NextResponse.json(
      {
        id: result.order.id,
        orderNumber: result.order.orderNumber,
        total: result.order.total,
        status: result.order.status,
        ticketText: result.ticketText,
        whatsappUrl: result.whatsappUrl,
        notified: result.notified,
      },
      { status: 201 }
    );
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Не удалось оформить заказ." },
      { status: 400 }
    );
  }
}
