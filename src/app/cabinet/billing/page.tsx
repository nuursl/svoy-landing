"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_CONFIG, formatKzt } from "@/lib/site-config";

export default function CabinetBillingPage() {
  const [selectedPlan, setSelectedPlan] = useState<"START" | "PRO" | "NETWORK">("PRO");
  const [cycle, setCycle] = useState<"MONTH" | "YEAR">("MONTH");
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const requestRenewal = async () => {
    setSending(true);
    try {
      const res = await fetch("/api/cabinet/billing/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: selectedPlan, billingCycle: cycle }),
      });
      const json = await res.json();
      if (res.ok) setWaUrl(json.whatsappUrl);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-[26px] font-black text-ink sm:text-[32px]">
          Тариф и оплата
        </h1>
        <p className="mt-2 text-[15.5px] text-ink-muted">
          Онлайн-эквайринг в MVP не подключён — оставьте заявку на продление, и мы выставим счёт / QR без комиссии.
        </p>
      </div>

      <div className="inline-flex rounded-full border border-ink/15 bg-paper p-1">
        <button
          type="button"
          onClick={() => setCycle("MONTH")}
          className={`h-10 rounded-full px-5 text-[14px] font-semibold ${
            cycle === "MONTH" ? "bg-ink text-cream" : "text-ink-muted"
          }`}
        >
          Месяц
        </button>
        <button
          type="button"
          onClick={() => setCycle("YEAR")}
          className={`h-10 rounded-full px-5 text-[14px] font-semibold ${
            cycle === "YEAR" ? "bg-ink text-cream" : "text-ink-muted"
          }`}
        >
          Год −15%
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {SITE_CONFIG.pricing.plans.map((plan) => {
          const price =
            cycle === "YEAR"
              ? Math.round(plan.monthlyPrice * 0.85)
              : plan.monthlyPrice;
          const active = selectedPlan === plan.id;
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => setSelectedPlan(plan.id)}
              className={`rounded-[22px] border p-5 text-left transition-all ${
                active
                  ? "border-2 border-tomato bg-ink text-cream"
                  : "border-ink/12 bg-white text-ink hover:border-ink/30"
              }`}
            >
              <p className="font-display text-[20px] font-extrabold">{plan.name}</p>
              <p className="mt-2 font-display text-[26px] font-black tabular-nums">
                {formatKzt(price)}
                <span className="text-[14px] font-normal opacity-75"> /мес</span>
              </p>
              <p className={`mt-2 text-[13.5px] ${active ? "text-ink-on-dark-muted" : "text-ink-muted"}`}>
                {plan.description}
              </p>
            </button>
          );
        })}
      </div>

      {waUrl ? (
        <div className="rounded-[22px] border border-ink/15 bg-mustard/50 p-6">
          <div className="flex items-center gap-2 font-bold text-ink">
            <CheckCircle2 className="h-5 w-5" />
            Заявка на продление сохранена
          </div>
          <p className="mt-2 text-[14.5px] text-ink/85">
            Мы получили запрос. Для мгновенного подтверждения напишите в WhatsApp:
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[14.5px] font-semibold text-cream"
          >
            <MessageCircle className="h-4.5 w-4.5" />
            Написать в WhatsApp
          </a>
        </div>
      ) : (
        <button
          type="button"
          onClick={requestRenewal}
          disabled={sending}
          className="inline-flex h-13 items-center justify-center rounded-full bg-tomato px-8 text-[15.5px] font-bold text-ink hover:bg-[#ff5e40] disabled:opacity-60"
        >
          {sending ? "Отправляем..." : `Продлить тариф ${selectedPlan}`}
        </button>
      )}
    </div>
  );
}
