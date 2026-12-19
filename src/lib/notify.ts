/**
 * Отправка уведомлений в Telegram Bot API (если заданы TELEGRAM_BOT_TOKEN и chatId).
 * Если токен не задан — безопасно пропускает отправку без ошибок (без логирования секретов).
 */
export async function sendTelegramMessage(
  text: string,
  targetChatId?: string | null
): Promise<{ sent: boolean; channel: "telegram" | "none" }> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = targetChatId || process.env.TELEGRAM_ADMIN_CHAT_ID;

  if (!token || !chatId) {
    return { sent: false, channel: "none" };
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      return { sent: false, channel: "none" };
    }
    return { sent: true, channel: "telegram" };
  } catch {
    return { sent: false, channel: "none" };
  }
}
