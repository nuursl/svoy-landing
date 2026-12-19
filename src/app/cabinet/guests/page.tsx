"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Search, Users } from "lucide-react";
import { buildWhatsAppUrl, formatDateTimeRu, formatKzt } from "@/lib/site-config";

interface GuestRow {
  id: string;
  name: string;
  phone: string;
  orderCount: number;
  totalSpent: number;
  lastOrderAt: string;
}

export default function CabinetGuestsPage() {
  const [guests, setGuests] = useState<GuestRow[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true);
      fetch(`/api/cabinet/guests?q=${encodeURIComponent(q)}`)
        .then((r) => r.json())
        .then((d) => setGuests(d.guests || []))
        .finally(() => setLoading(false));
    }, 200);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-[26px] font-black text-ink sm:text-[32px]">
          База гостей
        </h1>
        <div className="relative w-full sm:w-[280px]">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Поиск по имени или номеру"
            className="h-11 w-full rounded-full border border-ink/15 bg-white pr-4 pl-10 text-[14.5px]"
          />
        </div>
      </div>

      {loading ? (
        <div className="h-44 animate-pulse rounded-[22px] bg-paper" />
      ) : guests.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-ink/20 bg-paper/40 p-10 text-center">
          <Users className="mx-auto h-8 w-8 text-ink-muted/60" />
          <p className="mt-3 text-[15.5px] text-ink-muted">
            Гости появятся здесь автоматически после первого заказа на вашей витрине.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[24px] border border-ink/12 bg-white">
          <table className="w-full min-w-[640px] text-left text-[14.5px]">
            <thead className="border-b border-ink/10 bg-paper/60 text-[13px] text-ink-muted">
              <tr>
                <th className="py-3.5 pl-5 pr-3">Гость</th>
                <th className="px-3 py-3.5">Телефон</th>
                <th className="px-3 py-3.5">Заказов</th>
                <th className="px-3 py-3.5">Сумма</th>
                <th className="px-3 py-3.5">Последний</th>
                <th className="py-3.5 pl-3 pr-5 text-right">Связь</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {guests.map((g) => (
                <tr key={g.id}>
                  <td className="py-3.5 pl-5 pr-3 font-semibold text-ink">{g.name}</td>
                  <td className="px-3 py-3.5 tabular-nums text-ink-muted">{g.phone}</td>
                  <td className="px-3 py-3.5 font-bold tabular-nums text-ink">{g.orderCount}</td>
                  <td className="px-3 py-3.5 font-bold tabular-nums text-ink">
                    {formatKzt(g.totalSpent)}
                  </td>
                  <td className="px-3 py-3.5 text-ink-muted">
                    {formatDateTimeRu(g.lastOrderAt)}
                  </td>
                  <td className="py-3.5 pl-3 pr-5 text-right">
                    <a
                      href={buildWhatsAppUrl(`Здравствуйте, ${g.name}!`, g.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-mustard px-3 text-[12.5px] font-bold text-ink hover:bg-tomato"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
