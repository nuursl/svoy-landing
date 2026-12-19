"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BrandMark } from "./BrandMark";

interface InitialTenant {
  name: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  cuisine: string;
  slug: string;
  deliveryEnabled: boolean;
  pickupEnabled: boolean;
  dineInEnabled: boolean;
  minOrder: number;
  deliveryFee: number;
  avgPrepMinutes: number;
}

const STEP_TITLES = [
  "Заведение",
  "Формат и доставка",
  "Меню",
  "Ссылка и запуск",
] as const;

function toSlugClient(str: string): string {
  const map: Record<string, string> = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh",
    з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
    п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts",
    ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
  };
  return str
    .toLowerCase()
    .split("")
    .map((c) => map[c] ?? c)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export function OnboardingClient({ initial }: { initial: InitialTenant }) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const [name, setName] = useState(initial.name);
  const [city, setCity] = useState(initial.city || "Алматы");
  const [address, setAddress] = useState(initial.address);
  const [phone, setPhone] = useState(initial.phone);
  const [whatsapp, setWhatsapp] = useState(initial.whatsapp);
  const [instagram, setInstagram] = useState(initial.instagram);
  const [cuisine, setCuisine] = useState(initial.cuisine || "Донеры и бургеры");

  const [deliveryEnabled, setDeliveryEnabled] = useState(initial.deliveryEnabled);
  const [pickupEnabled, setPickupEnabled] = useState(initial.pickupEnabled);
  const [dineInEnabled, setDineInEnabled] = useState(initial.dineInEnabled);
  const [zonesText, setZonesText] = useState("Центр, Бостандыкский район");
  const [minOrder, setMinOrder] = useState(String(initial.minOrder || 2000));
  const [deliveryFee, setDeliveryFee] = useState(String(initial.deliveryFee || 800));
  const [avgPrepMinutes, setAvgPrepMinutes] = useState(String(initial.avgPrepMinutes || 35));

  const [menuSource, setMenuSource] = useState("");
  const [slug, setSlug] = useState(initial.slug);

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const nextStep = () => {
    setError(null);
    if (step === 1) {
      if (name.trim().length < 2 || city.trim().length < 2) {
        setError("Укажите название заведения и город.");
        return;
      }
      if (!slug || slug.startsWith("kafe-")) {
        const auto = toSlugClient(name);
        if (auto.length >= 3) setSlug(auto);
      }
    }
    if (step === 2 && !deliveryEnabled && !pickupEnabled) {
      setError("Включите хотя бы доставку или самовывоз.");
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleFinish = async () => {
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          city: city.trim(),
          address: address.trim(),
          phone: phone.trim(),
          whatsapp: whatsapp.trim() || phone.trim(),
          instagram: instagram.trim(),
          cuisine: cuisine.trim(),
          deliveryEnabled,
          pickupEnabled,
          dineInEnabled,
          deliveryZones: zonesText
            .split(",")
            .map((z) => z.trim())
            .filter(Boolean),
          minOrder: Number(minOrder) || 0,
          deliveryFee: Number(deliveryFee) || 0,
          avgPrepMinutes: Number(avgPrepMinutes) || 35,
          onboardingMenuSource: menuSource.trim(),
          slug: slug.trim().toLowerCase(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Не удалось сохранить настройки.");
        return;
      }
      router.push(data.redirectTo || "/cabinet");
      router.refresh();
    } catch {
      setError("Ошибка сети. Попробуйте ещё раз.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-cream px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-[680px]">
        <div className="mb-6 flex items-center justify-between">
          <BrandMark />
          <span className="text-[14px] font-semibold text-ink-muted">
            Шаг {step} из 4
          </span>
        </div>

        {/* Прогресс */}
        <div className="mb-6 grid grid-cols-4 gap-2">
          {STEP_TITLES.map((title, idx) => {
            const num = idx + 1;
            const done = num < step;
            const current = num === step;
            return (
              <div key={title}>
                <div
                  className={`h-2 rounded-full transition-colors ${
                    done || current ? "bg-tomato" : "bg-ink/12"
                  }`}
                />
                <p
                  className={`mt-1.5 hidden text-[12px] font-semibold sm:block ${
                    current ? "text-ink" : "text-ink-muted"
                  }`}
                >
                  {num}. {title}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-[28px] border border-ink/12 bg-white p-6 shadow-sm sm:p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h1 className="font-display text-[24px] font-black text-ink">
                Расскажите о заведении
              </h1>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[14px] font-medium text-ink">Название *</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например, Doner House"
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[14px] font-medium text-ink">Город *</label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Алматы"
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[14px] font-medium text-ink">Кухня</label>
                  <input
                    value={cuisine}
                    onChange={(e) => setCuisine(e.target.value)}
                    placeholder="Донеры, бургеры, кофе"
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[14px] font-medium text-ink">Адрес</label>
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="ул. Абая, 44"
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[14px] font-medium text-ink">Телефон *</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 778 597 03 37"
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[14px] font-medium text-ink">Instagram</label>
                  <input
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@mycafe_kz"
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h1 className="font-display text-[24px] font-black text-ink">
                Формат работы и доставка
              </h1>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: "Доставка", active: deliveryEnabled, toggle: () => setDeliveryEnabled((v) => !v) },
                  { label: "Самовывоз", active: pickupEnabled, toggle: () => setPickupEnabled((v) => !v) },
                  { label: "В зале", active: dineInEnabled, toggle: () => setDineInEnabled((v) => !v) },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={opt.toggle}
                    className={`inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[14.5px] font-semibold ${
                      opt.active
                        ? "border-ink bg-mustard text-ink"
                        : "border-ink/15 bg-cream text-ink-muted"
                    }`}
                  >
                    {opt.active && <Check className="h-4 w-4" />}
                    {opt.label}
                  </button>
                ))}
              </div>

              <div>
                <label className="mb-1 block text-[14px] font-medium text-ink">Зоны доставки (через запятую)</label>
                <input
                  value={zonesText}
                  onChange={(e) => setZonesText(e.target.value)}
                  className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[14px] font-medium text-ink">Мин. заказ (₸)</label>
                  <input
                    type="number"
                    value={minOrder}
                    onChange={(e) => setMinOrder(e.target.value)}
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[14px] font-medium text-ink">Доставка (₸)</label>
                  <input
                    type="number"
                    value={deliveryFee}
                    onChange={(e) => setDeliveryFee(e.target.value)}
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[14px] font-medium text-ink">Готовка (мин)</label>
                  <input
                    type="number"
                    value={avgPrepMinutes}
                    onChange={(e) => setAvgPrepMinutes(e.target.value)}
                    className="h-12 w-full rounded-[14px] border border-ink/15 bg-cream/50 px-4 text-[16px]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h1 className="font-display text-[24px] font-black text-ink">
                Откуда взять меню?
              </h1>
              <p className="text-[15.5px] text-ink-muted">
                Оставьте ссылку на Instagram, PDF, Google Drive или напишите «заполню позже» —
                блюда можно добавить сразу в кабинете.
              </p>
              <textarea
                rows={4}
                value={menuSource}
                onChange={(e) => setMenuSource(e.target.value)}
                placeholder="https://www.instagram.com/... или ссылка на PDF-меню"
                className="w-full rounded-[16px] border border-ink/15 bg-cream/50 p-4 text-[15.5px]"
              />
              <button
                type="button"
                onClick={() => setMenuSource("Заполню позже в кабинете")}
                className="h-10 rounded-full border border-ink/15 bg-paper px-4 text-[13.5px] font-semibold text-ink hover:bg-mustard"
              >
                Заполню позже
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h1 className="font-display text-[24px] font-black text-ink">
                Выберите ссылку витрины
              </h1>
              <p className="text-[15.5px] text-ink-muted">
                По этой ссылке ваши гости будут открывать меню и делать заказы без приложения.
              </p>
              <div className="flex items-center overflow-hidden rounded-[16px] border border-ink/20 bg-cream/60">
                <span className="border-r border-ink/10 bg-paper px-4 py-3 text-[14.5px] font-semibold text-ink-muted">
                  /s/
                </span>
                <input
                  value={slug}
                  onChange={(e) =>
                    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
                  }
                  placeholder="my-doner"
                  className="h-12 flex-1 bg-transparent px-4 text-[16px] font-semibold text-ink focus:outline-none"
                />
              </div>

              <div className="rounded-[18px] bg-paper p-4 text-[14.5px] leading-relaxed text-ink">
                <p><strong>Заведение:</strong> {name} ({city})</p>
                <p><strong>WhatsApp:</strong> {whatsapp || phone}</p>
                <p>
                  <strong>Формат:</strong>{" "}
                  {[deliveryEnabled && "Доставка", pickupEnabled && "Самовывоз", dineInEnabled && "Зал"]
                    .filter(Boolean)
                    .join(", ")}
                </p>
                <p><strong>Статус:</strong> 14 дней бесплатно (тариф Pro trial)</p>
              </div>
            </div>
          )}

          {error && (
            <p role="alert" className="mt-4 rounded-[12px] border border-tomato/40 bg-tomato/10 px-4 py-2.5 text-[14px] font-medium text-tomato-text">
              {error}
            </p>
          )}

          <div className="mt-7 flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep((s) => s - 1);
                }}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/20 px-5 text-[15px] font-semibold text-ink hover:bg-paper"
              >
                <ArrowLeft className="h-4 w-4" />
                Назад
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-[15px] font-semibold text-cream hover:bg-ink-soft"
              >
                Далее
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                disabled={saving}
                className="inline-flex h-13 items-center gap-2 rounded-full bg-tomato px-8 text-[15.5px] font-bold text-ink hover:bg-[#ff5e40] disabled:opacity-60"
              >
                {saving ? "Сохраняем..." : "Открыть кабинет"}
                <Check className="h-4.5 w-4.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
