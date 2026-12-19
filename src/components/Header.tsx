"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Instagram, Menu, MessageCircle, Phone, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "/demo", label: "Демо" },
  { href: "/pricing", label: "Цены" },
  { href: "/how-it-works", label: "Как подключиться" },
  { href: "/case/burger-na-raione", label: "Кейс" },
  { href: "/contacts", label: "Контакты" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-ink/10 bg-cream/95 backdrop-blur-md"
          : "border-b border-transparent bg-cream"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group shrink-0 rounded-lg py-1"
          aria-label="СВОЙ — на главную"
        >
          <BrandMark />
        </Link>

        <nav
          className="hidden items-center gap-5 xl:flex"
          aria-label="Основная навигация"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[14.5px] font-medium text-ink/80 transition-colors hover:text-tomato-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Контакты на десктопе */}
          <a
            href={SITE_CONFIG.contacts.phoneHref}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] font-semibold text-ink transition-colors hover:text-tomato-text lg:inline-flex"
          >
            <Phone className="h-4 w-4 text-tomato-text" aria-hidden="true" />
            {SITE_CONFIG.contacts.phoneDisplay}
          </a>

          <a
            href={SITE_CONFIG.contacts.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${SITE_CONFIG.contacts.instagramHandle}`}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-paper lg:inline-flex"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </a>

          <Link
            href="/login"
            className="hidden h-11 items-center justify-center whitespace-nowrap rounded-full border border-ink/15 px-4 text-[14px] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-paper md:inline-flex"
          >
            Войти
          </Link>

          <Link
            href="/register"
            className="hidden h-11 items-center justify-center whitespace-nowrap rounded-full bg-tomato px-5 text-[14.5px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff5e40] active:translate-y-0 sm:inline-flex"
          >
            Попробовать бесплатно
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-paper/70 text-ink transition-colors hover:bg-paper xl:hidden"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-[74px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto bg-cream px-5 pt-4 pb-8 xl:hidden"
        >
          <nav className="flex flex-col" aria-label="Мобильная навигация">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-ink/10 py-4 font-display text-[20px] font-bold tracking-[-0.02em] text-ink transition-colors hover:text-tomato-text"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="border-b border-ink/10 py-4 font-display text-[20px] font-bold tracking-[-0.02em] text-ink transition-colors hover:text-tomato-text"
            >
              Кабинет / Войти
            </Link>
          </nav>

          <div className="mt-6 space-y-3">
            <div className="flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.contacts.phoneHref}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper px-4 text-[14px] font-semibold text-ink"
              >
                <Phone className="h-4 w-4 text-tomato-text" />
                {SITE_CONFIG.contacts.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl("Здравствуйте! Интересует сервис «СВОЙ».")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/15 bg-mustard px-4 text-[14px] font-semibold text-ink"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={SITE_CONFIG.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-cream px-4 text-[14px] font-semibold text-ink"
              >
                <Instagram className="h-4 w-4" />
                {SITE_CONFIG.contacts.instagramHandle}
              </a>
            </div>
            <Link
              href="/register"
              onClick={() => setMenuOpen(false)}
              className="flex h-13 w-full items-center justify-center rounded-full bg-tomato text-[16px] font-semibold text-ink transition-colors hover:bg-[#ff5e40]"
            >
              Попробовать бесплатно
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
