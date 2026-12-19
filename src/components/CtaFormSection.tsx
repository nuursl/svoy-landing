"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { ContactIcons } from "./ContactIcons";
import { Reveal } from "./Reveal";

const POINT_OPTIONS = ["1", "2–3", "4+"] as const;

export function CtaFormSection({ source = "landing" }: { source?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [points, setPoints] = useState<(typeof POINT_OPTIONS)[number]>("1");
  const [website, setWebsite] = useState(""); // honeypot
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    mode: "telegram" | "fallback";
    message: string;
    whatsappUrl: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedCity = city.trim();

    if (trimmedName.length < 2) {
      setError("Укажите ваше имя.");
      return;
    }
    if (trimmedPhone.replace(/\D/g, "").length < 10) {
      setError("Введите корректный телефон или WhatsApp (минимум 10 цифр).");
      return;
    }

    const fallbackText = [
      "Здравствуйте! Нужна консультация по сервису «СВОЙ».",
      `Имя: ${trimmedName}`,
      `Телефон/WhatsApp: ${trimmedPhone}`,
      `Город: ${trimmedCity || "не указан"}`,
      `Точек: ${points}`,
    ].join("\n");
    const fallbackWa = buildWhatsAppUrl(fallbackText);

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch(SITE_CONFIG.leadsApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          city: trimmedCity,
          pointsCount: points,
          source,
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setResult({
          mode: "telegram",
          message: "Заявка улетела в Telegram. Свяжемся в течение дня.",
          whatsappUrl: data.whatsappUrl || fallbackWa,
        });
        return;
      }

      // Если Telegram-секреты ещё не заданы на Worker — честно даём кнопку WhatsApp
      setResult({
        mode: "fallback",
        message:
          data.error ||
          "Сейчас не удалось доставить заявку в Telegram — отправьте её в один клик в WhatsApp.",
        whatsappUrl: data.whatsappUrl || fallbackWa,
      });
    } catch {
      setResult({
        mode: "fallback",
        message:
          "Не удалось связаться с сервером заявок — отправьте заявку сразу в WhatsApp.",
        whatsappUrl: fallbackWa,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="cta"
      className="on-dark bg-ink py-20 text-cream sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-6">
          <h2 className="heading-section max-w-[14ch] text-balance text-cream">
            Нужна консультация?
          </h2>
          <p className="mt-5 max-w-[42ch] text-[17px] leading-[1.55] text-ink-on-dark-muted">
            Оставьте контакт — заявка сразу приходит в Telegram. Посчитаем
            экономию на комиссии и покажем запуск под ваше меню.
          </p>

          <div className="mt-8">
            <ContactIcons
              variant="dark"
              size="md"
              waMessage="Здравствуйте! Нужна консультация по сервису «СВОЙ»."
            />
          </div>
        </Reveal>

        <Reveal delayMs={60} className="lg:col-span-6">
          <div className="rounded-[24px] border border-cream/12 bg-ink-soft p-6 sm:p-8">
            {result ? (
              <div className="py-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mustard text-ink">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <h3 className="mt-4 font-display text-[22px] font-extrabold text-cream">
                  {result.mode === "telegram" ? "Заявка отправлена" : "Отправьте в WhatsApp"}
                </h3>
                <p className="mt-2.5 max-w-[42ch] text-[15.5px] leading-[1.55] text-ink-on-dark-muted">
                  {result.message}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-tomato px-6 text-[15px] font-semibold text-ink hover:bg-[#ff5e40]"
                  >
                    <MessageCircle className="h-4.5 w-4.5" />
                    Открыть WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setName("");
                      setPhone("");
                      setCity("");
                    }}
                    className="inline-flex h-12 items-center justify-center rounded-full border border-cream/20 px-5 text-[14.5px] font-semibold text-cream hover:bg-cream/10"
                  >
                    Новая заявка
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label htmlFor="lead-name" className="mb-1.5 block text-[13.5px] font-medium text-cream/90">
                    Имя
                  </label>
                  <input
                    id="lead-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Айдар"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 w-full rounded-[14px] border border-cream/15 bg-ink px-4 text-[16px] text-cream placeholder:text-ink-on-dark-muted/60 focus:border-mustard focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="lead-phone" className="mb-1.5 block text-[13.5px] font-medium text-cream/90">
                    Телефон / WhatsApp
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+7 778 597 03 37"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-12 w-full rounded-[14px] border border-cream/15 bg-ink px-4 text-[16px] text-cream placeholder:text-ink-on-dark-muted/60 focus:border-mustard focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="lead-city" className="mb-1.5 block text-[13.5px] font-medium text-cream/90">
                    Город
                  </label>
                  <input
                    id="lead-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Алматы"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-12 w-full rounded-[14px] border border-cream/15 bg-ink px-4 text-[16px] text-cream placeholder:text-ink-on-dark-muted/60 focus:border-mustard focus:outline-none"
                  />
                </div>

                <fieldset>
                  <legend className="mb-2 block text-[13.5px] font-medium text-cream/90">
                    Сколько точек
                  </legend>
                  <div className="grid grid-cols-3 gap-2">
                    {POINT_OPTIONS.map((option) => {
                      const active = points === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPoints(option)}
                          aria-pressed={active}
                          className={`h-11 rounded-[12px] border text-[15px] font-semibold transition-colors ${
                            active
                              ? "border-mustard bg-mustard text-ink"
                              : "border-cream/15 bg-ink text-cream hover:border-cream/35"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {error && (
                  <p
                    role="alert"
                    className="rounded-[12px] border border-tomato/50 bg-tomato/15 px-3.5 py-2.5 text-[14px] font-medium text-cream"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 inline-flex h-[52px] w-full items-center justify-center rounded-full bg-tomato px-6 text-[16px] font-semibold text-ink transition-colors hover:bg-[#ff5e40] disabled:opacity-60"
                >
                  {submitting ? "Отправляем..." : "Получить консультацию"}
                </button>

                <p className="text-center text-[13px] text-ink-on-dark-muted">
                  Ответим в течение дня. Без спама.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
