import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

export default function CabinetStaticPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
      <div className="max-w-[480px] rounded-[28px] border border-ink/12 bg-white p-8 shadow-sm">
        <h1 className="font-display text-[24px] font-black text-ink">Кабинет владельца</h1>
        <p className="mt-3 text-[15px] leading-[1.55] text-ink-muted">
          Попробуйте живой демо-кабинет прямо сейчас. Полноценная серверная версия с БД и
          авторизацией находится в ветке{" "}
          <a
            href="https://github.com/nuursl/svoy-landing/tree/fullstack"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-tomato-text underline"
          >
            fullstack
          </a>
          .
        </p>
        <Link
          href="/demo/cabinet"
          className="mt-6 inline-flex h-13 items-center gap-2 rounded-full bg-tomato px-7 text-[15.5px] font-bold text-ink"
        >
          <LayoutDashboard className="h-4.5 w-4.5" />
          Открыть демо-кабинет
        </Link>
      </div>
    </main>
  );
}
