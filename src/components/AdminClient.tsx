"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, LogOut, MessageCircle } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl, formatDateTimeRu } from "@/lib/site-config";

interface AdminTenant {
  id: string;
  name: string;
  city: string;
  slug: string;
  status: string;
  isDemo: boolean;
  trialEndsAt: string | null;
  notes: string;
  createdAt: string;
  subscription: { plan: string; status: string } | null;
  _count: { orders: number; menuItems: number; guests: number };
}

interface AdminLead {
  id: string;
  name: string;
  phone: string;
  city: string;
  pointsCount: string;
  source: string;
  status: string;
  notes: string;
  createdAt: string;
}

interface AdminData {
  metrics: {
    totalTenants: number;
    activeTenants: number;
    trialTenants: number;
    totalLeads: number;
    newLeads: number;
  };
  tenants: AdminTenant[];
  leads: AdminLead[];
}

export function AdminClient({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/admin/overview");
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Ошибка доступа");
      return;
    }
    setData(json);
  };

  useEffect(() => {
    load();
  }, []);

  const updateTenant = async (id: string, payload: Record<string, unknown>) => {
    await fetch(`/api/admin/tenants/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await load();
  };

  const updateLead = async (id: string, payload: Record<string, unknown>) => {
    await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    await load();
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-cream pb-16">
      <header className="border-b border-ink/10 bg-ink text-cream">
        <div className="mx-auto flex h-[70px] max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandMark variant="light" size="sm" />
            <span className="rounded-full bg-mustard px-2.5 py-0.5 text-[11.5px] font-bold text-ink">
              ADMIN
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-[13.5px] text-ink-on-dark-muted sm:inline">
              {adminEmail}
            </span>
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-cream/20 px-4 text-[13.5px] font-semibold text-cream hover:bg-cream/10"
            >
              <LogOut className="h-4 w-4" />
              Выйти
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] space-y-8 px-4 pt-8 sm:px-6 lg:px-8">
        <h1 className="font-display text-[28px] font-black text-ink sm:text-[34px]">
          Платформенная админка
        </h1>

        {error && (
          <p className="rounded-[14px] border border-tomato/40 bg-tomato/10 p-4 text-tomato-text">
            {error}
          </p>
        )}

        {!data ? (
          <div className="h-64 animate-pulse rounded-[24px] bg-paper" />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-[20px] border border-ink/10 bg-white p-5">
                <p className="text-[13px] text-ink-muted">Всего заведений</p>
                <p className="mt-1 font-display text-[30px] font-black tabular-nums text-ink">
                  {data.metrics.totalTenants}
                </p>
              </div>
              <div className="rounded-[20px] border border-ink/10 bg-white p-5">
                <p className="text-[13px] text-ink-muted">Активных</p>
                <p className="mt-1 font-display text-[30px] font-black tabular-nums text-emerald-700">
                  {data.metrics.activeTenants}
                </p>
              </div>
              <div className="rounded-[20px] border border-ink/10 bg-white p-5">
                <p className="text-[13px] text-ink-muted">На trial</p>
                <p className="mt-1 font-display text-[30px] font-black tabular-nums text-tomato-text">
                  {data.metrics.trialTenants}
                </p>
              </div>
              <div className="rounded-[20px] border border-ink/10 bg-ink p-5 text-cream">
                <p className="text-[13px] text-ink-on-dark-muted">Лидов (новых)</p>
                <p className="mt-1 font-display text-[30px] font-black tabular-nums text-mustard">
                  {data.metrics.totalLeads} ({data.metrics.newLeads})
                </p>
              </div>
            </div>

            {/* Заведения */}
            <section className="rounded-[24px] border border-ink/12 bg-white p-5 sm:p-6">
              <h2 className="font-display text-[20px] font-bold text-ink">Заведения</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[820px] text-left text-[14px]">
                  <thead className="border-b border-ink/10 text-[12.5px] text-ink-muted">
                    <tr>
                      <th className="py-3 pr-3">Название</th>
                      <th className="px-3 py-3">Город</th>
                      <th className="px-3 py-3">Тариф</th>
                      <th className="px-3 py-3">Статус</th>
                      <th className="px-3 py-3">Заказы / Меню</th>
                      <th className="px-3 py-3">Дата</th>
                      <th className="py-3 pl-3 text-right">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {data.tenants.map((t) => (
                      <tr key={t.id}>
                        <td className="py-3.5 pr-3">
                          <Link
                            href={`/s/${encodeURIComponent(t.slug)}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 font-semibold text-ink hover:text-tomato-text"
                          >
                            {t.name}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <p className="text-[12px] text-ink-muted">
                            /s/{t.slug} {t.isDemo ? "· DEMO" : ""}
                          </p>
                        </td>
                        <td className="px-3 py-3.5">{t.city}</td>
                        <td className="px-3 py-3.5 font-semibold">
                          {t.subscription?.plan || "—"}
                        </td>
                        <td className="px-3 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${
                              t.status === "ACTIVE"
                                ? "bg-emerald-100 text-emerald-900"
                                : t.status === "TRIAL"
                                  ? "bg-mustard text-ink"
                                  : "bg-tomato/20 text-tomato-text"
                            }`}
                          >
                            {t.status}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 tabular-nums">
                          {t._count.orders} / {t._count.menuItems}
                        </td>
                        <td className="px-3 py-3.5 text-ink-muted">
                          {formatDateTimeRu(t.createdAt)}
                        </td>
                        <td className="py-3.5 pl-3 text-right">
                          <div className="inline-flex flex-wrap justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateTenant(t.id, { status: "ACTIVE" })}
                              className="h-8 rounded-full border border-ink/15 bg-paper px-3 text-[12px] font-semibold hover:bg-emerald-100"
                            >
                              Актив
                            </button>
                            <button
                              type="button"
                              onClick={() => updateTenant(t.id, { status: "SUSPENDED" })}
                              className="h-8 rounded-full border border-ink/15 bg-paper px-3 text-[12px] font-semibold hover:bg-tomato/20"
                            >
                              Пауза
                            </button>
                            <button
                              type="button"
                              onClick={() => updateTenant(t.id, { extendTrialDays: 14 })}
                              className="h-8 rounded-full border border-ink/15 bg-mustard px-3 text-[12px] font-bold text-ink"
                            >
                              +14д trial
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Лиды */}
            <section className="rounded-[24px] border border-ink/12 bg-white p-5 sm:p-6">
              <h2 className="font-display text-[20px] font-bold text-ink">
                Лиды с лендинга и продления
              </h2>
              {data.leads.length === 0 ? (
                <p className="mt-4 text-[15px] text-ink-muted">Пока нет заявок.</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-[14px]">
                    <thead className="border-b border-ink/10 text-[12.5px] text-ink-muted">
                      <tr>
                        <th className="py-3 pr-3">Имя</th>
                        <th className="px-3 py-3">Телефон</th>
                        <th className="px-3 py-3">Город / Точек</th>
                        <th className="px-3 py-3">Источник</th>
                        <th className="px-3 py-3">Статус</th>
                        <th className="py-3 pl-3 text-right">Дата / Действия</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink/10">
                      {data.leads.map((l) => (
                        <tr key={l.id}>
                          <td className="py-3.5 pr-3 font-semibold text-ink">{l.name}</td>
                          <td className="px-3 py-3.5 tabular-nums">
                            <a
                              href={buildWhatsAppUrl(`Здравствуйте, ${l.name}! По вашей заявке в «СВОЙ»:`, l.phone)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-tomato-text hover:underline"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              {l.phone}
                            </a>
                          </td>
                          <td className="px-3 py-3.5">
                            {l.city || "—"} · {l.pointsCount}
                          </td>
                          <td className="px-3 py-3.5 text-ink-muted">{l.source}</td>
                          <td className="px-3 py-3.5">
                            <select
                              value={l.status}
                              onChange={(e) => updateLead(l.id, { status: e.target.value })}
                              className="h-9 rounded-full border border-ink/15 bg-paper px-3 text-[12.5px] font-semibold"
                            >
                              <option value="NEW">NEW</option>
                              <option value="CONTACTED">CONTACTED</option>
                              <option value="CONVERTED">CONVERTED</option>
                              <option value="ARCHIVED">ARCHIVED</option>
                            </select>
                          </td>
                          <td className="py-3.5 pl-3 text-right text-ink-muted">
                            {formatDateTimeRu(l.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
