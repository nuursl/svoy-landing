import Link from "next/link";
import { LayoutDashboard, MessageCircle, Phone } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-cream px-4 py-12">
      <div className="mx-auto w-full max-w-[480px]">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="group">
            <BrandMark />
          </Link>
        </div>

        <div className="rounded-[28px] border border-ink/12 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="font-display text-[24px] font-black text-ink">
            Вход в кабинет
          </h1>
          <p className="mt-3 text-[15px] leading-[1.55] text-ink-muted">
            Этот адрес (`cvoy.mooo.com`) работает на статическом хостинге GitHub Pages,
            поэтому реальная авторизация и база данных отключены на этом зеркале.
            Полноценный сервер с Prisma, HttpOnly-сессиями и админкой выложен в ветку{" "}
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

          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/demo/cabinet"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-tomato text-[15.5px] font-bold text-ink hover:bg-[#ff5e40]"
            >
              <LayoutDashboard className="h-4.5 w-4.5" />
              Открыть демо-кабинет
            </Link>
            <a
              href={buildWhatsAppUrl("Здравствуйте! Хочу доступ в личный кабинет «СВОЙ».")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-semibold text-cream hover:bg-ink-soft"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              Получить доступ в WhatsApp
            </a>
            <a
              href={SITE_CONFIG.contacts.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper text-[14.5px] font-semibold text-ink"
            >
              <Phone className="h-4 w-4 text-tomato-text" />
              {SITE_CONFIG.contacts.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
