"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Instagram,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { buildPhoneHref, buildWhatsAppUrl, formatKzt } from "@/lib/site-config";
import { formatOrderCardText } from "@/lib/order-format";
import {
  loadDemoOrders,
  resetDemoOrders,
  saveDemoOrders,
  type StaticMenuItem,
  type StaticModifier,
  type StaticModifierGroup,
  type StaticOrder,
} from "@/lib/static-demo-store";
import { BrandMark } from "./BrandMark";

interface TenantInfo {
  slug: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  hours: string;
  deliveryEnabled: boolean;
  pickupEnabled: boolean;
  minOrder: number;
  deliveryFee: number;
  avgPrepMinutes: number;
  isDemo: boolean;
}

interface CartEntry {
  key: string;
  item: StaticMenuItem;
  quantity: number;
  modifiers: StaticModifier[];
}

interface StaticStorefrontProps {
  mode: "demo" | "storefront";
  tenant: TenantInfo;
  categories: { id: string; name: string }[];
  items: StaticMenuItem[];
}

export function StaticStorefront({
  mode,
  tenant,
  categories,
  items,
}: StaticStorefrontProps) {
  const router = useRouter();
  const isDemo = mode === "demo";

  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [modalItem, setModalItem] = useState<StaticMenuItem | null>(null);
  const [selectedMods, setSelectedMods] = useState<Record<string, string[]>>({});
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  const [fulfillmentType, setFulfillmentType] = useState<"DELIVERY" | "PICKUP">("DELIVERY");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"KASPI" | "CARD" | "CASH">("KASPI");
  const [error, setError] = useState<string | null>(null);
  const [placedCaseOrder, setPlacedCaseOrder] = useState<{
    orderNumber: number;
    ticketText: string;
    whatsappUrl: string;
  } | null>(null);

  const visibleItems = useMemo(
    () =>
      activeCategory === "all"
        ? items
        : items.filter((i) => i.categoryId === activeCategory),
    [activeCategory, items]
  );

  const cartCount = useMemo(() => cart.reduce((s, c) => s + c.quantity, 0), [cart]);
  const subtotal = useMemo(
    () =>
      cart.reduce((s, c) => {
        const modSum = c.modifiers.reduce((m, x) => m + x.priceDelta, 0);
        return s + (c.item.price + modSum) * c.quantity;
      }, 0),
    [cart]
  );
  const deliveryFee = fulfillmentType === "DELIVERY" && subtotal > 0 ? tenant.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  const ownerPreviewText = useMemo(
    () =>
      formatOrderCardText({
        orderNumber: 1003,
        tenantName: tenant.name,
        fulfillmentType,
        customerName: customerName.trim() || "Айдар",
        customerPhone: customerPhone.trim() || "+7 778 597 03 37",
        address: address.trim() || "ул. Абая, 44, кв. 12",
        comment: comment.trim(),
        paymentMethod,
        items:
          cart.length > 0
            ? cart.map((c) => ({
                name: c.item.name,
                quantity: c.quantity,
                unitPrice: c.item.price,
                modifiers: c.modifiers.map((m) => ({
                  name: m.name,
                  priceDelta: m.priceDelta,
                })),
              }))
            : [
                {
                  name: items[0]?.name || "Донер говядина",
                  quantity: 1,
                  unitPrice: items[0]?.price || 2800,
                  modifiers: [],
                },
              ],
        subtotal: cart.length > 0 ? subtotal : items[0]?.price || 2800,
        deliveryFee:
          cart.length > 0
            ? deliveryFee
            : fulfillmentType === "DELIVERY"
              ? tenant.deliveryFee
              : 0,
        total:
          cart.length > 0
            ? total
            : (items[0]?.price || 2800) +
              (fulfillmentType === "DELIVERY" ? tenant.deliveryFee : 0),
      }),
    [tenant, fulfillmentType, customerName, customerPhone, address, comment, paymentMethod, cart, items, subtotal, deliveryFee, total]
  );

  const openDish = (item: StaticMenuItem) => {
    if (!item.available) return;
    if (item.modifierGroups.length === 0) {
      addToCart(item, []);
      return;
    }
    const defaults: Record<string, string[]> = {};
    for (const grp of item.modifierGroups) {
      defaults[grp.id] = grp.required && !grp.multiSelect && grp.modifiers[0]
        ? [grp.modifiers[0].id]
        : [];
    }
    setSelectedMods(defaults);
    setModalItem(item);
  };

  const toggleModifier = (group: StaticModifierGroup, modId: string) => {
    setSelectedMods((prev) => {
      const current = prev[group.id] || [];
      if (group.multiSelect) {
        return {
          ...prev,
          [group.id]: current.includes(modId)
            ? current.filter((x) => x !== modId)
            : [...current, modId],
        };
      }
      return { ...prev, [group.id]: [modId] };
    });
  };

  const addToCart = (item: StaticMenuItem, modifiers: StaticModifier[]) => {
    const key = `${item.id}:${modifiers.map((m) => m.id).sort().join(",")}`;
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.key === key);
      if (idx >= 0) {
        return prev.map((c, i) => (i === idx ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { key, item, quantity: 1, modifiers }];
    });
  };

  const confirmModalAdd = () => {
    if (!modalItem) return;
    const mods: StaticModifier[] = [];
    for (const grp of modalItem.modifierGroups) {
      const ids = selectedMods[grp.id] || [];
      for (const m of grp.modifiers) {
        if (ids.includes(m.id)) mods.push(m);
      }
    }
    addToCart(modalItem, mods);
    setModalItem(null);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const handleResetDemo = () => {
    resetDemoOrders();
    setCart([]);
    setCustomerName("");
    setCustomerPhone("");
    setAddress("");
    setComment("");
    setError(null);
  };

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setError("Добавьте хотя бы одно блюдо в корзину.");
      return;
    }
    if (customerName.trim().length < 2) {
      setError("Укажите ваше имя.");
      return;
    }
    if (customerPhone.replace(/\D/g, "").length < 10) {
      setError("Введите корректный телефон (минимум 10 цифр).");
      return;
    }
    if (fulfillmentType === "DELIVERY" && address.trim().length < 5) {
      setError("Укажите адрес доставки.");
      return;
    }
    if (fulfillmentType === "DELIVERY" && subtotal < tenant.minOrder) {
      setError(`Минимальная сумма доставки — ${formatKzt(tenant.minOrder)}.`);
      return;
    }

    setError(null);

    if (isDemo) {
      const existing = loadDemoOrders();
      const maxNum = existing.reduce((m, o) => Math.max(m, o.orderNumber), 1000);
      const nextNum = maxNum + 1;
      const orderId = `demo-${Date.now()}`;
      const newOrder: StaticOrder = {
        id: orderId,
        orderNumber: nextNum,
        tenantName: tenant.name,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        fulfillmentType,
        address: fulfillmentType === "DELIVERY" ? address.trim() : "",
        comment: comment.trim(),
        paymentMethod,
        status: "NEW",
        subtotal,
        deliveryFee,
        total,
        createdAt: new Date().toISOString(),
        items: cart.map((c, i) => {
          const modsSum = c.modifiers.reduce((s, m) => s + m.priceDelta, 0);
          return {
            id: `${orderId}-${i}`,
            name: c.item.name,
            unitPrice: c.item.price,
            quantity: c.quantity,
            modifiersJson: JSON.stringify(
              c.modifiers.map((m) => ({ name: m.name, priceDelta: m.priceDelta }))
            ),
            lineTotal: (c.item.price + modsSum) * c.quantity,
          };
        }),
      };
      saveDemoOrders([newOrder, ...existing]);
      setCart([]);
      setMobileCartOpen(false);
      router.push(`/demo/order/?id=${encodeURIComponent(orderId)}`);
      return;
    }

    const orderNum = 1000 + Math.floor(Math.random() * 900);
    const ticketText = formatOrderCardText({
      orderNumber: orderNum,
      tenantName: tenant.name,
      fulfillmentType,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: fulfillmentType === "DELIVERY" ? address.trim() : "",
      comment: comment.trim(),
      paymentMethod,
      items: cart.map((c) => ({
        name: c.item.name,
        quantity: c.quantity,
        unitPrice: c.item.price,
        modifiers: c.modifiers.map((m) => ({ name: m.name, priceDelta: m.priceDelta })),
      })),
      subtotal,
      deliveryFee,
      total,
    });
    setPlacedCaseOrder({
      orderNumber: orderNum,
      ticketText,
      whatsappUrl: buildWhatsAppUrl(ticketText, tenant.whatsapp),
    });
    setCart([]);
    setMobileCartOpen(false);
  };

  const cartPanel = (
    <div className="rounded-[24px] border border-ink/12 bg-white p-5 shadow-[0_14px_34px_-16px_rgba(20,20,20,0.12)]">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[19px] font-extrabold text-ink">Ваш заказ</h2>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={() => setCart([])}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-ink-muted hover:text-tomato-text"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Очистить
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="mt-5 rounded-[16px] border border-dashed border-ink/20 bg-paper/50 p-5 text-center">
          <ShoppingBag className="mx-auto h-7 w-7 text-ink-muted/60" />
          <p className="mt-2 text-[14.5px] font-medium text-ink-muted">
            Корзина пуста — добавьте блюда из меню.
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {cart.map((entry) => {
            const modSum = entry.modifiers.reduce((s, m) => s + m.priceDelta, 0);
            const lineSum = (entry.item.price + modSum) * entry.quantity;
            return (
              <li
                key={entry.key}
                className="flex items-start justify-between gap-3 border-b border-ink/10 pb-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] font-semibold text-ink">{entry.item.name}</p>
                  {entry.modifiers.length > 0 && (
                    <p className="mt-0.5 text-[12.5px] text-ink-muted">
                      + {entry.modifiers.map((m) => m.name).join(", ")}
                    </p>
                  )}
                  <p className="mt-1 text-[13.5px] font-bold tabular-nums text-tomato-text">
                    {formatKzt(lineSum)}
                  </p>
                </div>
                <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper px-1 py-1">
                  <button
                    type="button"
                    onClick={() => updateCartQty(entry.key, -1)}
                    aria-label="Уменьшить"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream text-ink hover:bg-mustard"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[18px] text-center text-[13.5px] font-bold tabular-nums">
                    {entry.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(entry.key, 1)}
                    aria-label="Увеличить"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream text-ink hover:bg-mustard"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <form onSubmit={handleCheckout} noValidate className="mt-5 space-y-3">
        <div className="grid grid-cols-2 gap-2 rounded-full bg-paper p-1">
          <button
            type="button"
            onClick={() => setFulfillmentType("DELIVERY")}
            className={`h-10 rounded-full text-[13.5px] font-semibold transition-colors ${
              fulfillmentType === "DELIVERY" ? "bg-ink text-cream" : "text-ink-muted hover:text-ink"
            }`}
          >
            Доставка
          </button>
          <button
            type="button"
            onClick={() => setFulfillmentType("PICKUP")}
            className={`h-10 rounded-full text-[13.5px] font-semibold transition-colors ${
              fulfillmentType === "PICKUP" ? "bg-ink text-cream" : "text-ink-muted hover:text-ink"
            }`}
          >
            Самовывоз
          </button>
        </div>

        <input
          type="text"
          placeholder="Ваше имя *"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
          required
        />
        <input
          type="tel"
          inputMode="tel"
          placeholder="Телефон / WhatsApp *"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
          required
        />
        {fulfillmentType === "DELIVERY" && (
          <input
            type="text"
            placeholder="Улица, дом, квартира *"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
            required
          />
        )}
        <input
          type="text"
          placeholder="Комментарий к заказу"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/60 px-3.5 text-[15px]"
        />

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: "KASPI" as const, label: "Kaspi" },
            { id: "CARD" as const, label: "Карта" },
            { id: "CASH" as const, label: "Наличные" },
          ].map((pm) => (
            <button
              key={pm.id}
              type="button"
              onClick={() => setPaymentMethod(pm.id)}
              className={`h-10 rounded-[10px] border text-[13px] font-semibold ${
                paymentMethod === pm.id
                  ? "border-ink bg-mustard text-ink"
                  : "border-ink/15 bg-cream/60 text-ink-muted"
              }`}
            >
              {pm.label}
            </button>
          ))}
        </div>

        <div className="ticket-divider pt-3 text-[14.5px]">
          <div className="flex justify-between text-ink-muted">
            <span>Подытог</span>
            <span className="tabular-nums">{formatKzt(subtotal)}</span>
          </div>
          {fulfillmentType === "DELIVERY" && (
            <div className="mt-1 flex justify-between text-ink-muted">
              <span>Доставка</span>
              <span className="tabular-nums">{formatKzt(deliveryFee)}</span>
            </div>
          )}
          <div className="mt-2 flex justify-between text-[17px] font-extrabold text-ink">
            <span>Итого</span>
            <span className="tabular-nums">{formatKzt(total)}</span>
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-[12px] border border-tomato/40 bg-tomato/10 px-3 py-2 text-[13.5px] font-medium text-tomato-text">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={cart.length === 0}
          className="inline-flex h-13 w-full items-center justify-center rounded-full bg-tomato px-6 text-[15.5px] font-bold text-ink transition-colors hover:bg-[#ff5e40] disabled:opacity-50"
        >
          {isDemo ? "Оформить демо-заказ" : "Оформить заказ в WhatsApp"}
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream pb-24 lg:pb-16">
      {isDemo && (
        <div className="border-b border-ink/15 bg-mustard">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <p className="text-[13.5px] font-bold text-ink">
              Это демо. Заказы не отправляются в реальный WhatsApp.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/25 bg-cream px-3.5 text-[13px] font-semibold text-ink hover:bg-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Сбросить демо
              </button>
              <Link
                href="/demo/cabinet"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[13px] font-semibold text-cream hover:bg-ink-soft"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                Открыть кабинет
              </Link>
              <Link href="/" className="px-2 text-[13px] font-semibold text-ink/80 hover:underline">
                На сайт СВОЙ
              </Link>
            </div>
          </div>
        </div>
      )}

      <header className="border-b border-ink/10 bg-cream/95">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-display text-[24px] font-black tracking-[-0.035em] text-ink sm:text-[32px]">
                {tenant.name}
              </h1>
              {isDemo && (
                <span className="rounded-full bg-tomato px-2.5 py-0.5 text-[11.5px] font-bold text-ink">
                  DEMO
                </span>
              )}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-tomato-text" />
                {tenant.city} · {tenant.address}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-tomato-text" />
                {tenant.hours} · ~{tenant.avgPrepMinutes} мин
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={buildPhoneHref(tenant.phone)}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-4 text-[13.5px] font-semibold text-ink hover:bg-mustard"
            >
              <Phone className="h-4 w-4 text-tomato-text" />
              {tenant.phone}
            </a>
            <a
              href={`https://www.instagram.com/${tenant.instagram.replace(/^@/, "")}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-4 text-[13.5px] font-semibold text-ink hover:bg-mustard"
            >
              <Instagram className="h-4 w-4 text-tomato-text" />
              {tenant.instagram}
            </a>
            {!isDemo && (
              <Link
                href="/"
                className="hidden sm:inline-flex items-center rounded-full border border-ink/10 bg-cream px-3 py-1.5"
              >
                <BrandMark size="sm" />
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 pt-6 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-8">
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`h-11 shrink-0 rounded-full px-5 text-[14px] font-semibold ${
                activeCategory === "all" ? "bg-ink text-cream" : "border border-ink/15 bg-paper text-ink"
              }`}
            >
              Все
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`h-11 shrink-0 rounded-full px-5 text-[14px] font-semibold ${
                  activeCategory === cat.id ? "bg-ink text-cream" : "border border-ink/15 bg-paper text-ink"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-white shadow-[0_10px_28px_-16px_rgba(20,20,20,0.1)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper">
                  <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                  {item.weight && (
                    <span className="absolute right-3 bottom-3 rounded-full bg-ink/80 px-2.5 py-1 text-[12px] font-semibold text-cream">
                      {item.weight}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h2 className="font-display text-[17px] font-bold leading-snug text-ink">
                    {item.name}
                  </h2>
                  <p className="mt-1.5 flex-1 text-[14px] leading-[1.48] text-ink-muted">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="font-display text-[18px] font-extrabold tabular-nums text-ink">
                      {formatKzt(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => openDish(item)}
                      className="inline-flex h-11 items-center gap-1.5 rounded-full bg-tomato px-4 text-[14px] font-bold text-ink hover:bg-[#ff5e40]"
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                      {item.modifierGroups.length > 0 ? "Выбрать" : "В корзину"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="hidden space-y-5 lg:col-span-5 lg:block xl:col-span-4">
          <div className="sticky top-6 space-y-5">
            {cartPanel}
            {isDemo && (
              <div className="on-dark rounded-[24px] bg-ink p-5 text-cream">
                <div className="flex items-center gap-2 text-[13px] font-bold text-mustard">
                  <MessageCircle className="h-4 w-4" />
                  <Send className="h-4 w-4 text-tomato-on-dark" />
                  Что получит владелец
                </div>
                <p className="mt-1.5 text-[12.5px] text-ink-on-dark-muted">
                  Готовая карточка заказа для WhatsApp и Telegram:
                </p>
                <pre className="mt-3 whitespace-pre-wrap rounded-[14px] bg-ink-soft p-3.5 font-sans text-[12.5px] leading-[1.55] text-cream/95">
                  {ownerPreviewText}
                </pre>
              </div>
            )}
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/95 px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => setMobileCartOpen(true)}
          className="flex h-[52px] w-full items-center justify-between rounded-full bg-tomato px-6 text-[15.5px] font-bold text-ink"
        >
          <span className="inline-flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Корзина ({cartCount})
          </span>
          <span className="tabular-nums">{formatKzt(total)}</span>
        </button>
      </div>

      {mobileCartOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-ink/50 lg:hidden">
          <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-cream p-4">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-display text-[17px] font-bold text-ink">Оформление</span>
              <button
                type="button"
                onClick={() => setMobileCartOpen(false)}
                aria-label="Закрыть"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {cartPanel}
          </div>
        </div>
      )}

      {placedCaseOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
          <div className="w-full max-w-[460px] rounded-[28px] bg-cream p-6 shadow-2xl">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mustard text-ink">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h2 className="font-display text-[20px] font-extrabold text-ink">
                Заказ #{placedCaseOrder.orderNumber} готов
              </h2>
            </div>
            <pre className="mt-4 whitespace-pre-wrap rounded-[16px] bg-white p-4 font-sans text-[13px] leading-[1.55] text-ink">
              {placedCaseOrder.ticketText}
            </pre>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={placedCaseOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-tomato text-[15px] font-bold text-ink"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Отправить в WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setPlacedCaseOrder(null)}
                className="inline-flex h-12 items-center justify-center rounded-full border border-ink/20 px-5 text-[14.5px] font-semibold text-ink"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {modalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
          <div role="dialog" aria-modal="true" className="max-h-[90vh] w-full max-w-[460px] overflow-y-auto rounded-[28px] bg-cream p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[20px] font-extrabold text-ink">{modalItem.name}</h2>
                <p className="mt-1 text-[14px] text-ink-muted">{formatKzt(modalItem.price)}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalItem(null)}
                aria-label="Закрыть"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-5">
              {modalItem.modifierGroups.map((grp) => (
                <fieldset key={grp.id}>
                  <legend className="text-[14px] font-bold text-ink">
                    {grp.name} {grp.required && <span className="text-tomato-text">· обязательно</span>}
                  </legend>
                  <div className="mt-2.5 space-y-2">
                    {grp.modifiers.map((mod) => {
                      const active = (selectedMods[grp.id] || []).includes(mod.id);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => toggleModifier(grp, mod.id)}
                          className={`flex h-12 w-full items-center justify-between rounded-[14px] border px-4 text-[14.5px] font-medium ${
                            active ? "border-ink bg-mustard text-ink" : "border-ink/15 bg-white text-ink"
                          }`}
                        >
                          <span>{mod.name}</span>
                          <span className="font-bold tabular-nums">
                            {mod.priceDelta > 0 ? `+${formatKzt(mod.priceDelta)}` : "0 ₸"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
            <button
              type="button"
              onClick={confirmModalAdd}
              className="mt-6 inline-flex h-13 w-full items-center justify-center rounded-full bg-tomato text-[15.5px] font-bold text-ink hover:bg-[#ff5e40]"
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
