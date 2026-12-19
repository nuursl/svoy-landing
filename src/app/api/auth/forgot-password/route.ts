import { NextResponse } from "next/server";
import { forgotPasswordSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { buildWhatsAppUrl } from "@/lib/site-config";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`forgot:${ip}`, 5, 60_000 * 10);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Слишком много запросов. Попробуйте позже." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос." }, { status: 400 });
  }

  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Укажите email." },
      { status: 400 }
    );
  }

  // В MVP SMTP не настроен — не раскрываем наличие email, предлагаем быстрое восстановление через WhatsApp поддержки.
  return NextResponse.json({
    ok: true,
    message:
      "В текущей MVP-версии автоотправка писем не подключена. Напишите в поддержку в WhatsApp — сбросим доступ после проверки номера.",
    whatsappUrl: buildWhatsAppUrl(
      `Здравствуйте! Нужен сброс пароля для аккаунта ${parsed.data.email} в «СВОЙ».`
    ),
  });
}
