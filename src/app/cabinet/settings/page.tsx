"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check } from "lucide-react";

export default function CabinetSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    city: "",
    address: "",
    phone: "",
    whatsapp: "",
    instagram: "",
    hours: "",
    minOrder: 2000,
    deliveryFee: 800,
    avgPrepMinutes: 35,
    deliveryEnabled: true,
    pickupEnabled: true,
    deliveryZonesText: "",
    paymentMethods: ["KASPI", "CARD", "CASH"] as string[],
    telegramChatId: "",
  });

  useEffect(() => {
    fetch("/api/cabinet/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.tenant) {
          setForm({
            name: d.tenant.name || "",
            slug: d.tenant.slug || "",
            city: d.tenant.city || "",
            address: d.tenant.address || "",
            phone: d.tenant.phone || "",
            whatsapp: d.tenant.whatsapp || "",
            instagram: d.tenant.instagram || "",
            hours: d.tenant.hours || "",
            minOrder: d.tenant.minOrder ?? 2000,
            deliveryFee: d.tenant.deliveryFee ?? 800,
            avgPrepMinutes: d.tenant.avgPrepMinutes ?? 35,
            deliveryEnabled: Boolean(d.tenant.deliveryEnabled),
            pickupEnabled: Boolean(d.tenant.pickupEnabled),
            deliveryZonesText: (d.tenant.deliveryZones || []).join(", "),
            paymentMethods: d.tenant.paymentMethods || ["KASPI", "CARD", "CASH"],
            telegramChatId: d.tenant.telegramChatId || "",
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const togglePay = (id: string) => {
    setForm((prev) => {
      const has = prev.paymentMethods.includes(id);
      const next = has
        ? prev.paymentMethods.filter((x) => x !== id)
        : [...prev.paymentMethods, id];
      return { ...prev, paymentMethods: next.length ? next : [id] };
    });
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const res = await fetch("/api/cabinet/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          slug: form.slug,
          city: form.city,
          address: form.address,
          phone: form.phone,
          whatsapp: form.whatsapp,
          instagram: form.instagram,
          hours: form.hours,
          minOrder: Number(form.minOrder) || 0,
          deliveryFee: Number(form.deliveryFee) || 0,
          avgPrepMinutes: Number(form.avgPrepMinutes) || 35,
          deliveryEnabled: form.deliveryEnabled,
          pickupEnabled: form.pickupEnabled,
          deliveryZones: form.deliveryZonesText
            .split(",")
            .map((z) => z.trim())
            .filter(Boolean),
          paymentMethods: form.paymentMethods,
          telegramChatId: form.telegramChatId,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Ошибка сохранения");
        return;
      }
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="h-96 animate-pulse rounded-[24px] bg-paper" />;
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-[26px] font-black text-ink sm:text-[32px]">
        Настройки заведения
      </h1>

      <form onSubmit={handleSave} className="space-y-5 rounded-[24px] border border-ink/10 bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">Название</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">Slug витрины (/s/...)</label>
            <input
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase() })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">Город</label>
            <input
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">Адрес</label>
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">Телефон</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">WhatsApp (цифры)</label>
            <input
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">Instagram</label>
            <input
              value={form.instagram}
              onChange={(e) => setForm({ ...form, instagram: e.target.value })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">График работы</label>
            <input
              value={form.hours}
              onChange={(e) => setForm({ ...form, hours: e.target.value })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">Мин. сумма доставки (₸)</label>
            <input
              type="number"
              value={form.minOrder}
              onChange={(e) => setForm({ ...form, minOrder: Number(e.target.value) })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[13.5px] font-medium text-ink">Стоимость доставки (₸)</label>
            <input
              type="number"
              value={form.deliveryFee}
              onChange={(e) => setForm({ ...form, deliveryFee: Number(e.target.value) })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[13.5px] font-medium text-ink">
              Зоны доставки (через запятую)
            </label>
            <input
              value={form.deliveryZonesText}
              onChange={(e) => setForm({ ...form, deliveryZonesText: e.target.value })}
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-[13.5px] font-medium text-ink">
              Telegram Chat ID (для автоуведомлений о новых заказах)
            </label>
            <input
              value={form.telegramChatId}
              onChange={(e) => setForm({ ...form, telegramChatId: e.target.value })}
              placeholder="Опционально — иначе используется WhatsApp"
              className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setForm({ ...form, deliveryEnabled: !form.deliveryEnabled })}
            className={`h-10 rounded-full border px-4 text-[13.5px] font-semibold ${
              form.deliveryEnabled ? "border-ink bg-mustard text-ink" : "border-ink/15 bg-cream text-ink-muted"
            }`}
          >
            Доставка
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, pickupEnabled: !form.pickupEnabled })}
            className={`h-10 rounded-full border px-4 text-[13.5px] font-semibold ${
              form.pickupEnabled ? "border-ink bg-mustard text-ink" : "border-ink/15 bg-cream text-ink-muted"
            }`}
          >
            Самовывоз
          </button>
          {["KASPI", "CARD", "CASH"].map((pm) => (
            <button
              key={pm}
              type="button"
              onClick={() => togglePay(pm)}
              className={`h-10 rounded-full border px-4 text-[13.5px] font-semibold ${
                form.paymentMethods.includes(pm)
                  ? "border-ink bg-ink text-cream"
                  : "border-ink/15 bg-cream text-ink-muted"
              }`}
            >
              {pm === "KASPI" ? "Kaspi" : pm === "CARD" ? "Карта" : "Наличные"}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="rounded-[12px] border border-tomato/40 bg-tomato/10 p-3 text-[14px] text-tomato-text">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-tomato px-7 text-[15px] font-bold text-ink hover:bg-[#ff5e40] disabled:opacity-60"
          >
            {saving ? "Сохраняем..." : "Сохранить настройки"}
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-emerald-800">
              <Check className="h-4 w-4" />
              Сохранено
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
