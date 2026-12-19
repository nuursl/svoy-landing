"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  // Скрываем на страницах кабинета/админки/онбординга/витрины заведения, чтобы не мешать UI
  if (
    pathname?.startsWith("/cabinet") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/onboarding") ||
    pathname?.startsWith("/s/") ||
    pathname?.startsWith("/demo")
  ) {
    return null;
  }

  return (
    <a
      href={buildWhatsAppUrl("Здравствуйте! Хочу узнать подробнее про сервис «СВОЙ».")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Написать в WhatsApp ${SITE_CONFIG.contacts.phoneDisplay}`}
      className="fixed right-4 bottom-20 z-40 inline-flex h-13 items-center gap-2 rounded-full border border-ink/15 bg-mustard px-4 text-[14px] font-bold text-ink shadow-[0_14px_30px_-10px_rgba(20,20,20,0.3)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-tomato md:right-6 md:bottom-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
