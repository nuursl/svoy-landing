"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";
import { Reveal } from "./Reveal";

const POINT_OPTIONS = ["1", "2–3", "4+"] as const;

export function CtaFormSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [points, setPoints] = useState<(typeof POINT_OPTIONS)[number]>("1");
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedCity = city.trim();

    if (!trimmedName) {
      setError("Укажите ваше имя.");
      return;
    }
    if (trimmedPhone.replace(/\D/g, "").length < 10) {
      setError("Введите корректный телефон или WhatsApp (минимум 10 цифр).");
      return;
    }

    setError(null);

    const message = [
      "Здравствуйте! Хочу демо сервиса «СВОЙ».",
      `Имя: ${trimmedName}`,
      `Телефон/WhatsApp: ${trimmedPhone}`,
      `Город: ${trimmedCity || "не указан"}`,
      `Сколько точек: ${points}`,
    ].join("\n");

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);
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
            агрегаторам.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 text-[14px] font-medium">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.06] px-4 py-2 text-cream">
              <span
                className="h-2 w-2 rounded-full bg-mustard"
                aria-hidden="true"
              />
              Запуск за 48 часов
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/[0.06] px-4 py-2 text-cream">
              <span
                className="h-2 w-2 rounded-full bg-tomato"
                aria-hidden="true"
              />
              14 дней бесплатно
            </span>
          </div>
        </Reveal>

        <Reveal delayMs={80} className="lg:col-span-6">
          <div className="rounded-[28px] border border-cream/12 bg-ink-soft p-6 sm:p-8 lg:p-9">
            {submittedUrl ? (
              <div className="py-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-mustard text-ink">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display text-[22px] font-extrabold tracking-[-0.02em] text-cream sm:text-[26px]">
                  Заявка готова
                </h3>
                <p className="mt-3 max-w-[40ch] text-[16px] leading-[1.55] text-ink-on-dark-muted">
                  Нажмите кнопку ниже, чтобы отправить заявку в WhatsApp с уже
                  заполненными данными — ответим в течение дня.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-tomato px-6 text-[16px] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-[#ff5e40]"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Открыть WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="inline-flex h-14 items-center justify-center rounded-full border border-cream/20 px-6 text-[15px] font-semibold text-cream transition-colors hover:bg-cream/10"
                  >
                    Изменить
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="lead-name"
                    className="mb-1.5 block text-[14px] font-medium text-cream/90"
                  >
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
                  <label
                    htmlFor="lead-phone"
                    className="mb-1.5 block text-[14px] font-medium text-cream/90"
                  >
                    Телефон / WhatsApp
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+7 700 000 00 00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-13 w-full rounded-[16px] border border-cream/15 bg-ink px-4 text-[16px] text-cream placeholder:text-ink-on-dark-muted/60 focus:border-mustard focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="lead-city"
                    className="mb-1.5 block text-[14px] font-medium text-cream/90"
                  >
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
                  className="mt-2 inline-flex h-14 w-full items-center justify-center rounded-full bg-tomato px-6 text-[16px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff5e40] active:translate-y-0"
                >
                  Получить демо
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
