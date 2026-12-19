"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Не удалось зарегистрироваться.");
        return;
      }
      router.push(data.redirectTo || "/onboarding");
      router.refresh();
    } catch {
      setError("Ошибка сети. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col justify-center bg-cream px-4 py-12">
      <div className="mx-auto w-full max-w-[460px]">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="group">
            <BrandMark />
          </Link>
        </div>

        <div className="rounded-[28px] border border-ink/12 bg-white p-6 shadow-[0_18px_44px_-20px_rgba(20,20,20,0.14)] sm:p-8">
          <span className="inline-flex rounded-full bg-mustard px-3 py-1 text-[12px] font-bold text-ink">
            14 дней бесплатно · 0% комиссии
          </span>
          <h1 className="mt-4 font-display text-[24px] font-black tracking-[-0.03em] text-ink">
            Создайте аккаунт
          </h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            Название заведения и настройки меню заполните на следующем шаге.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="reg-name" className="mb-1.5 block text-[14px] font-medium text-ink">
                Ваше имя
              </label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Айдар"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px] text-ink focus:border-tomato focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="reg-phone" className="mb-1.5 block text-[14px] font-medium text-ink">
                Телефон / WhatsApp
              </label>
              <input
                id="reg-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 778 597 03 37"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px] text-ink focus:border-tomato focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-[14px] font-medium text-ink">
                Email
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@mycafe.kz"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px] text-ink focus:border-tomato focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="mb-1.5 block text-[14px] font-medium text-ink">
                Пароль (от 8 символов)
              </label>
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Придумайте надёжный пароль"
                className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/60 px-4 text-[16px] text-ink focus:border-tomato focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-[12px] border border-tomato/40 bg-tomato/10 px-3.5 py-2.5 text-[14px] font-medium text-tomato-text">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-13 w-full items-center justify-center rounded-full bg-tomato text-[16px] font-bold text-ink transition-colors hover:bg-[#ff5e40] disabled:opacity-60"
            >
              {loading ? "Создаём..." : "Создать и перейти к настройке"}
            </button>
          </form>

          <p className="mt-4 text-center text-[12.5px] text-ink-muted">
            Регистрируясь, вы соглашаетесь с{" "}
            <Link href="/privacy" className="underline hover:text-ink">
              политикой конфиденциальности
            </Link>{" "}
            и{" "}
            <Link href="/terms" className="underline hover:text-ink">
              условиями сервиса
            </Link>
            .
          </p>

          <p className="mt-5 text-center text-[14.5px] text-ink-muted">
            Уже есть аккаунт?{" "}
            <Link href="/login" className="font-semibold text-ink underline underline-offset-4 hover:text-tomato-text">
              Войти
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
