"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { buildWhatsAppUrl } from "@/lib/site-config";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [cafe, setCafe] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Алматы");
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      "Здравствуйте! Хочу подключить заведение к «СВОЙ» (14 дней бесплатно).",
      `Имя: ${name.trim()}`,
      `Заведение: ${cafe.trim()}`,
      `Город: ${city.trim()}`,
      `Телефон/WhatsApp: ${phone.trim()}`,
    ].join("\n");
    setWaUrl(buildWhatsAppUrl(msg));
  };

  return (
    <main className="flex min-h-screen flex-col justify-center bg-cream px-4 py-12">
      <div className="mx-auto w-full max-w-[480px]">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="group">
            <BrandMark />
          </Link>
        </div>

        <div className="rounded-[28px] border border-ink/12 bg-white p-6 shadow-sm sm:p-8">
          <span className="inline-flex rounded-full bg-mustard px-3 py-1 text-[12px] font-bold text-ink">
            14 дней бесплатно · Запуск за 48 часов
          </span>
          <h1 className="mt-4 font-display text-[24px] font-black text-ink">
            Подключить заведение
          </h1>
          <p className="mt-2 text-[14.5px] text-ink-muted">
            Заполните короткую заявку — сразу откроется WhatsApp с готовыми данными для запуска.
          </p>

          {waUrl ? (
            <div className="mt-6 space-y-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-tomato text-[15.5px] font-bold text-ink hover:bg-[#ff5e40]"
              >
                <MessageCircle className="h-5 w-5" />
                Отправить заявку в WhatsApp
              </a>
              <Link
                href="/demo"
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-ink/15 bg-paper text-[14.5px] font-semibold text-ink"
              >
                Пока посмотреть демо
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше имя *"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px]"
              />
              <input
                required
                value={cafe}
                onChange={(e) => setCafe(e.target.value)}
                placeholder="Название заведения *"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px]"
              />
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Телефон / WhatsApp *"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px]"
              />
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Город"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px]"
              />
              <button
                type="submit"
                className="inline-flex h-13 w-full items-center justify-center rounded-full bg-tomato text-[16px] font-bold text-ink hover:bg-[#ff5e40]"
              >
                Начать подключение
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
