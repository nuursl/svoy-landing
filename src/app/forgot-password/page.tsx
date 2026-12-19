"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Ошибка запроса.");
        return;
      }
      setMessage(data.message);
      setWaUrl(data.whatsappUrl);
    } catch {
      setError("Ошибка сети.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col justify-center bg-cream px-4 py-12">
      <div className="mx-auto w-full max-w-[440px]">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="group">
            <BrandMark />
          </Link>
        </div>

        <div className="rounded-[28px] border border-ink/12 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="font-display text-[22px] font-black text-ink">
            Восстановление пароля
          </h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            Укажите email от аккаунта — подготовим запрос в поддержку для сброса доступа.
          </p>

          {message ? (
            <div className="mt-6 space-y-4">
              <p className="rounded-[14px] border border-ink/15 bg-paper p-4 text-[14.5px] leading-relaxed text-ink">
                {message}
              </p>
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-tomato text-[15px] font-bold text-ink hover:bg-[#ff5e40]"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  Написать в WhatsApp поддержки
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@mycafe.kz"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px] text-ink focus:border-tomato focus:outline-none"
              />
              {error && (
                <p role="alert" className="text-[14px] font-medium text-tomato-text">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-cream hover:bg-ink-soft disabled:opacity-60"
              >
                {loading ? "Отправка..." : "Продолжить"}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-[14px] text-ink-muted">
            <Link href="/login" className="font-semibold text-ink underline">
              Вернуться ко входу
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
