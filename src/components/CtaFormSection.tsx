"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Instagram, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Reveal } from "./Reveal";

const POINT_OPTIONS = ["1", "2–3", "4+"] as const;

export function CtaFormSection({ source = "landing" }: { source?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [points, setPoints] = useState<(typeof POINT_OPTIONS)[number]>("1");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    leadId: string;
    whatsappUrl: string;
    channel: string;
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

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          city: trimmedCity,
          pointsCount: points,
          source,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Не удалось отправить заявку. Попробуйте ещё раз.");
        return;
      }
      setResult({
        leadId: data.id,
        whatsappUrl: data.whatsappUrl,
        channel: data.notificationChannel,
      });
    } catch {
      setError("Ошибка сети. Попробуйте ещё раз или напишите сразу в WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="cta"
      className="on-dark relative overflow-hidden bg-ink py-20 text-cream sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-6">
          <h2 className="heading-section max-w-[14ch] text-balance text-cream">
            Заберите своих гостей себе
          </h2>
          <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.55] text-ink-on-dark-muted sm:text-[19px]">
            Оставьте контакт — покажем демо и посчитаем, сколько вы отдаёте
            агрегаторам. Заявка сохраняется в системе сразу.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-[15px]">
            <a
              href={SITE_CONFIG.contacts.phoneHref}
              className="inline-flex w-fit items-center gap-2.5 font-semibold text-cream transition-colors hover:text-mustard"
            >
              <Phone className="h-4.5 w-4.5 text-tomato-on-dark" aria-hidden="true" />
              {SITE_CONFIG.contacts.phoneDisplay}
            </a>
            <a
              href={SITE_CONFIG.contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2.5 font-semibold text-cream transition-colors hover:text-mustard"
            >
              <MessageCircle className="h-4.5 w-4.5 text-mustard" aria-hidden="true" />
              Написать в WhatsApp
            </a>
            <a
              href={SITE_CONFIG.contacts.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2.5 font-semibold text-cream transition-colors hover:text-mustard"
            >
              <Instagram className="h-4.5 w-4.5 text-tomato-on-dark" aria-hidden="true" />
              {SITE_CONFIG.contacts.instagramHandle}
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={80} className="lg:col-span-6">
          <div className="rounded-[28px] border border-cream/12 bg-ink-soft p-6 sm:p-8 lg:p-9">
            {result ? (
              <div className="py-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mustard text-ink">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display text-[22px] font-extrabold tracking-[-0.02em] text-cream sm:text-[26px]">
                  Заявка сохранена
                </h3>
                <p className="mt-3 max-w-[42ch] text-[16px] leading-[1.55] text-ink-on-dark-muted">
                  Мы получили ваш контакт (номер заявки{" "}
                  <span className="font-semibold text-cream">
                    #{result.leadId.slice(-6).toUpperCase()}
                  </span>
                  )
                  {result.channel === "telegram"
                    ? " и отправили уведомление в Telegram."
                    : ". Чтобы ускорить запуск, можете сразу написать в WhatsApp с готовым текстом."}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-tomato px-6 text-[16px] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-[#ff5e40]"
                  >
                    <MessageCircle className="h-5 w-5" />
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
                    className="inline-flex h-14 items-center justify-center rounded-full border border-cream/20 px-6 text-[15px] font-semibold text-cream transition-colors hover:bg-cream/10"
                  >
                    Новая заявка
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="lead-name" className="mb-1.5 block text-[14px] font-medium text-cream/90">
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
                    className="h-13 w-full rounded-[16px] border border-cream/15 bg-ink px-4 text-[16px] text-cream placeholder:text-ink-on-dark-muted/60 focus:border-mustard focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="lead-phone" className="mb-1.5 block text-[14px] font-medium text-cream/90">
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
                    className="h-13 w-full rounded-[16px] border border-cream/15 bg-ink px-4 text-[16px] text-cream placeholder:text-ink-on-dark-muted/60 focus:border-mustard focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="lead-city" className="mb-1.5 block text-[14px] font-medium text-cream/90">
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
                    className="h-13 w-full rounded-[16px] border border-cream/15 bg-ink px-4 text-[16px] text-cream placeholder:text-ink-on-dark-muted/60 focus:border-mustard focus:outline-none"
                  />
                </div>

                <fieldset>
                  <legend className="mb-2 block text-[14px] font-medium text-cream/90">
                    Сколько точек
                  </legend>
                  <div className="grid grid-cols-3 gap-2.5">
                    {POINT_OPTIONS.map((option) => {
                      const active = points === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPoints(option)}
                          aria-pressed={active}
                          className={`h-12 rounded-[14px] border text-[15px] font-semibold transition-all ${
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
                  className="mt-2 inline-flex h-14 w-full items-center justify-center rounded-full bg-tomato px-6 text-[16px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff5e40] active:translate-y-0 disabled:opacity-60"
                >
                  {submitting ? "Отправляем..." : "Получить демо"}
                </button>

                <p className="pt-1 text-center text-[13.5px] text-ink-on-dark-muted">
                  Перезвоним в течение дня. Без спама.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
