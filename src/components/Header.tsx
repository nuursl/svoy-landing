"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "#how", label: "Как работает" },
  { href: "#features", label: "Возможности" },
  { href: "#pricing", label: "Цены" },
  { href: "#case", label: "Кейс" },
  { href: "#faq", label: "FAQ" },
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
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group rounded-lg py-1"
          aria-label="СВОЙ — наверх"
        >
          <BrandMark />
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Основная навигация"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-ink/80 transition-colors hover:text-tomato-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className="hidden h-12 items-center justify-center rounded-full bg-tomato px-6 text-[15px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff5e40] active:translate-y-0 md:inline-flex"
          >
            Попробовать бесплатно
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-paper/60 text-ink transition-colors hover:bg-paper lg:hidden"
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
          className="fixed inset-x-0 top-[72px] bottom-0 z-50 flex flex-col justify-between bg-cream px-5 pt-6 pb-8 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Мобильная навигация">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-ink/10 py-5 font-display text-[22px] font-bold tracking-[-0.02em] text-ink transition-colors hover:text-tomato-text"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <a
              href="#cta"
              onClick={() => setMenuOpen(false)}
              className="flex h-14 w-full items-center justify-center rounded-full bg-tomato text-[16px] font-semibold text-ink transition-colors hover:bg-[#ff5e40]"
            >
              Попробовать бесплатно
            </a>
            <p className="text-center text-[14px] text-ink-muted">
              0% комиссии · 14 дней бесплатно · RU/KZ
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
