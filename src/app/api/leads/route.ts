import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { leadSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sendTelegramMessage } from "@/lib/notify";
import { buildWhatsAppUrl } from "@/lib/site-config";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`leads:${ip}`, 10, 60_000 * 5);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Слишком много заявок. Попробуйте чуть позже." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте поля формы." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const lead = await db.lead.create({
    data: {
      name: data.name,
      phone: data.phone,
      city: data.city,
      pointsCount: data.pointsCount,
      source: data.source,
      status: "NEW",
    },
  });

  const message = [
    "Новая заявка с сайта СВОЙ",
    `Имя: ${lead.name}`,
    `Телефон/WhatsApp: ${lead.phone}`,
    `Город: ${lead.city || "не указан"}`,
    `Точек: ${lead.pointsCount}`,
    `Источник: ${lead.source}`,
  ].join("\n");

  const tg = await sendTelegramMessage(message);
  const whatsappUrl = buildWhatsAppUrl(message);

  return NextResponse.json(
    {
      id: lead.id,
      ok: true,
      notificationChannel: tg.sent ? "telegram" : "whatsapp",
      whatsappUrl,
    },
    { status: 201 }
  );
}
