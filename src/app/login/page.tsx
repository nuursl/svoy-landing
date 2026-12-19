"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Не удалось войти.");
        return;
      }
      router.push(data.redirectTo || "/cabinet");
      router.refresh();
    } catch {
      setError("Ошибка сети. Попробуйте ещё раз.");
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

        <div className="rounded-[28px] border border-ink/12 bg-white p-6 shadow-[0_18px_44px_-20px_rgba(20,20,20,0.14)] sm:p-8">
          <h1 className="font-display text-[24px] font-black tracking-[-0.03em] text-ink">
            Вход в кабинет
          </h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            Управляйте заказами, меню и базой гостей.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-[14px] font-medium text-ink">
                Email
              </label>
              <input
                id="login-email"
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
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="login-password" className="text-[14px] font-medium text-ink">
                  Пароль
                </label>
                <Link
                  href="/forgot-password"
                  className="text-[13px] font-medium text-tomato-text hover:underline"
                >
                  Забыли пароль?
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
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
              {loading ? "Входим..." : "Войти"}
            </button>
          </form>

          <p className="mt-6 text-center text-[14.5px] text-ink-muted">
            Нет аккаунта?{" "}
            <Link href="/register" className="font-semibold text-ink underline underline-offset-4 hover:text-tomato-text">
              Запустить 14 дней бесплатно
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
