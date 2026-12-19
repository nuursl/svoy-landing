import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";
import { billingRequestSchema } from "@/lib/validators";
import { sendTelegramMessage } from "@/lib/notify";
import { buildWhatsAppUrl } from "@/lib/site-config";

export async function POST(request: Request) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = billingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Проверьте выбранный тариф." }, { status: 400 });
  }

  const lead = await db.lead.create({
    data: {
      name: `${ctx.user.name} (${ctx.tenant.name})`,
      phone: ctx.tenant.phone || ctx.user.phone,
      city: ctx.tenant.city,
      pointsCount: parsed.data.plan === "NETWORK" ? "4+" : "1",
      source: "billing-renewal",
      status: "NEW",
      notes: `Запрос продления тарифа ${parsed.data.plan} (${parsed.data.billingCycle}). ${parsed.data.comment}`,
    },
  });

  const text = [
    "Заявка на продление тарифа СВОЙ",
    `Заведение: ${ctx.tenant.name} (${ctx.tenant.slug})`,
    `Владелец: ${ctx.user.name} / ${ctx.user.phone}`,
    `Тариф: ${parsed.data.plan} (${parsed.data.billingCycle === "YEAR" ? "год −15%" : "месяц"})`,
    parsed.data.comment ? `Комментарий: ${parsed.data.comment}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  await sendTelegramMessage(text);

  return NextResponse.json(
    {
      ok: true,
      leadId: lead.id,
      whatsappUrl: buildWhatsAppUrl(text),
    },
    { status: 201 }
  );
}
