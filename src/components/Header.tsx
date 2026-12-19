"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { ContactIcons } from "./ContactIcons";

const NAV_LINKS = [
  { href: "/demo/", label: "Демо" },
  { href: "/how-it-works/", label: "Как подключиться" },
  { href: "/pricing/", label: "Цены" },
  { href: "/case/burger-na-raione/", label: "Кейс" },
  { href: "/contacts/", label: "Контакты" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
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
          : "border-b border-ink/[0.06] bg-cream"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group shrink-0 rounded-lg py-1"
          aria-label="СВОЙ — на главную"
        >
          <BrandMark />
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Основная навигация"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname === link.href.slice(0, -1);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[14.5px] font-medium transition-colors ${
                  active ? "text-tomato-text font-semibold" : "text-ink/75 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex">
            <ContactIcons size="sm" />
          </div>

          <Link
            href="/demo/"
            className="hidden h-10 items-center justify-center whitespace-nowrap rounded-full bg-tomato px-5 text-[14px] font-semibold text-ink transition-colors hover:bg-[#ff5e40] sm:inline-flex"
          >
            Открыть демо
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-cream text-ink transition-colors hover:bg-paper lg:hidden"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-[72px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto bg-cream px-5 pt-4 pb-8 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Мобильная навигация">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-ink/10 py-4 font-display text-[20px] font-bold tracking-[-0.02em] text-ink hover:text-tomato-text"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-8 space-y-4">
            <div className="flex justify-center">
              <ContactIcons size="md" />
            </div>
            <Link
              href="/demo/"
              onClick={() => setMenuOpen(false)}
              className="flex h-13 w-full items-center justify-center rounded-full bg-tomato text-[16px] font-bold text-ink"
            >
              Открыть демо
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
