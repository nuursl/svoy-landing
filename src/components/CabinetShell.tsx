"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  CreditCard,
  ExternalLink,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Settings,
  ShoppingBag,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { BrandMark } from "./BrandMark";

interface CabinetShellProps {
  tenantName: string;
  slug: string;
  status: string;
  trialDaysLeft: number | null;
  children: ReactNode;
}

const NAV_ITEMS = [
  { href: "/cabinet", label: "Обзор", icon: LayoutDashboard },
  { href: "/cabinet/orders", label: "Заказы", icon: ShoppingBag },
  { href: "/cabinet/menu", label: "Меню", icon: UtensilsCrossed },
  { href: "/cabinet/guests", label: "Гости", icon: Users },
  { href: "/cabinet/analytics", label: "Аналитика", icon: BarChart3 },
  { href: "/cabinet/settings", label: "Настройки", icon: Settings },
  { href: "/cabinet/billing", label: "Тариф", icon: CreditCard },
  { href: "/cabinet/support", label: "Поддержка", icon: HelpCircle },
] as const;

const MOBILE_NAV_ITEMS = NAV_ITEMS.slice(0, 5);

export function CabinetShell({
  tenantName,
  slug,
  status,
  trialDaysLeft,
  children,
}: CabinetShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-cream md:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-[256px] shrink-0 flex-col border-r border-ink/10 bg-paper p-5 md:flex">
        <Link href="/" className="group mb-7 inline-flex">
          <BrandMark size="sm" />
        </Link>

        <nav className="flex flex-1 flex-col gap-1" aria-label="Навигация кабинета">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/cabinet"
                ? pathname === "/cabinet"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex h-11 items-center gap-3 rounded-[14px] px-3.5 text-[14.5px] font-semibold transition-colors ${
                  active
                    ? "bg-ink text-cream"
                    : "text-ink/80 hover:bg-cream hover:text-ink"
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 inline-flex h-11 items-center gap-3 rounded-[14px] border border-ink/15 px-3.5 text-[14px] font-semibold text-ink-muted hover:bg-cream hover:text-ink"
        >
          <LogOut className="h-4 w-4" />
          Выйти
        </button>
      </aside>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-3 border-b border-ink/10 bg-cream/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="truncate font-display text-[17px] font-extrabold text-ink sm:text-[19px]">
              {tenantName}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {status === "TRIAL" && (
              <span className="hidden rounded-full bg-mustard px-3 py-1 text-[12px] font-bold text-ink sm:inline-flex">
                Trial{trialDaysLeft !== null ? `: ${trialDaysLeft} дн.` : ""}
              </span>
            )}
            {status === "SUSPENDED" && (
              <span className="rounded-full bg-tomato px-3 py-1 text-[12px] font-bold text-ink">
                Приостановлен
              </span>
            )}
            <Link
              href={`/s/${encodeURIComponent(slug)}`}
              target="_blank"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 text-[13px] font-semibold text-ink hover:bg-mustard"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Витрина</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Выйти"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink hover:bg-cream md:hidden"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1120px] flex-1 px-4 pt-6 pb-24 sm:px-6 lg:px-8 md:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Нижняя навигация кабинета"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-ink/12 bg-cream/95 px-1 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      >
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/cabinet"
              ? pathname === "/cabinet"
              : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[12px] text-[10.5px] font-semibold ${
                active ? "bg-ink text-cream" : "text-ink-muted"
              }`}
            >
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
