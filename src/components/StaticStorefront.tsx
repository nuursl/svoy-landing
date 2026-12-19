"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Send,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, formatDateTimeRu, formatKzt } from "@/lib/site-config";
import {
  ORDER_STATUS_LABELS,
  ORDER_STATUS_STYLES,
  formatOrderCardText,
} from "@/lib/order-format";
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
import { ContactIcons } from "./ContactIcons";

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

const DEMO_STATUSES: StaticOrder["status"][] = [
  "NEW",
  "PREPARING",
  "DELIVERING",
  "COMPLETED",
  "CANCELLED",
];

export function StaticStorefront({
  mode,
  tenant,
  categories,
  items: initialItems,
}: StaticStorefrontProps) {
  const router = useRouter();
  const isDemo = mode === "demo";

  // В демо все 8 функций работают прямо на одной странице по вкладкам — без логина и лишнего кабинета!
  const [tab, setTab] = useState<"menu" | "orders" | "guests" | "manage">("menu");
  const [menuItems, setMenuItems] = useState<StaticMenuItem[]>(initialItems);
  const [orders, setOrders] = useState<StaticOrder[]>([]);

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

  useEffect(() => {
    if (isDemo) setOrders(loadDemoOrders());
  }, [isDemo]);

  const visibleItems = useMemo(
    () =>
      activeCategory === "all"
        ? menuItems
        : menuItems.filter((i) => i.categoryId === activeCategory),
    [activeCategory, menuItems]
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

  // Аналитика и база гостей по демо-заказам
  const activeOrders = useMemo(
    () => orders.filter((o) => o.status !== "CANCELLED"),
    [orders]
  );
  const totalRevenue = useMemo(
    () => activeOrders.reduce((s, o) => s + o.total, 0),
    [activeOrders]
  );
  const avgCheck = activeOrders.length > 0 ? Math.round(totalRevenue / activeOrders.length) : 0;

  const guests = useMemo(() => {
    const map = new Map<string, { name: string; phone: string; count: number; total: number; lastAt: string }>();
    for (const o of orders) {
      const key = o.customerPhone.replace(/\D/g, "") || o.customerName;
      const prev = map.get(key) || {
        name: o.customerName,
        phone: o.customerPhone,
        count: 0,
        total: 0,
        lastAt: o.createdAt,
      };
      prev.count += 1;
      if (o.status !== "CANCELLED") prev.total += o.total;
      if (o.createdAt > prev.lastAt) prev.lastAt = o.createdAt;
      map.set(key, prev);
    }
    return [...map.values()].sort((a, b) => b.total - a.total);
  }, [orders]);

  const ownerPreviewText = useMemo(
    () =>
      formatOrderCardText({
        orderNumber: (orders[0]?.orderNumber || 1002) + 1,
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
                  name: menuItems[0]?.name || "Донер говядина",
                  quantity: 1,
                  unitPrice: menuItems[0]?.price || 2800,
                  modifiers: [],
                },
              ],
        subtotal: cart.length > 0 ? subtotal : menuItems[0]?.price || 2800,
        deliveryFee:
          cart.length > 0
            ? deliveryFee
            : fulfillmentType === "DELIVERY"
              ? tenant.deliveryFee
              : 0,
        total:
          cart.length > 0
            ? total
            : (menuItems[0]?.price || 2800) +
              (fulfillmentType === "DELIVERY" ? tenant.deliveryFee : 0),
      }),
    [orders, tenant, fulfillmentType, customerName, customerPhone, address, comment, paymentMethod, cart, menuItems, subtotal, deliveryFee, total]
  );

  const openDish = (item: StaticMenuItem) => {
    if (!item.available) return;
    if (item.modifierGroups.length === 0) {
      addToCart(item, []);
      return;
    }
    const defaults: Record<string, string[]> = {};
    for (const grp of item.modifierGroups) {
      defaults[grp.id] =
        grp.required && !grp.multiSelect && grp.modifiers[0] ? [grp.modifiers[0].id] : [];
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
    setOrders(resetDemoOrders());
    setMenuItems(initialItems);
    setCart([]);
    setCustomerName("");
    setCustomerPhone("");
    setAddress("");
    setComment("");
    setError(null);
  };

  const changeOrderStatus = (id: string, status: StaticOrder["status"]) => {
    const next = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(next);
    saveDemoOrders(next);
  };

  const toggleStopList = (id: string) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, available: !m.available } : m))
    );
  };

  const updateItemPrice = (id: string, newPrice: number) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, price: Math.max(0, newPrice) } : m))
    );
  };

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setError("Добавьте хотя бы одно блюдо.");
      return;
    }
    if (customerName.trim().length < 2) {
      setError("Укажите имя.");
      return;
    }
    if (customerPhone.replace(/\D/g, "").length < 10) {
      setError("Введите телефон (минимум 10 цифр).");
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
      const orderId = `demo-${Date.now()}`;
      const newOrder: StaticOrder = {
        id: orderId,
        orderNumber: maxNum + 1,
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
      const updated = [newOrder, ...existing];
      saveDemoOrders(updated);
      setOrders(updated);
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
    <div className="rounded-[20px] border border-ink/12 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[18px] font-extrabold text-ink">Заказ</h2>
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
        <div className="mt-4 rounded-[14px] border border-dashed border-ink/20 bg-paper/40 p-5 text-center text-[14px] text-ink-muted">
          Добавьте блюда из меню слева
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
                  <p className="text-[14px] font-semibold text-ink">{entry.item.name}</p>
                  {entry.modifiers.length > 0 && (
                    <p className="mt-0.5 text-[12px] text-ink-muted">
                      + {entry.modifiers.map((m) => m.name).join(", ")}
                    </p>
                  )}
                  <p className="mt-1 text-[13px] font-bold tabular-nums text-tomato-text">
                    {formatKzt(lineSum)}
                  </p>
                </div>
                <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-paper p-0.5">
                  <button
                    type="button"
                    onClick={() => updateCartQty(entry.key, -1)}
                    aria-label="Уменьшить"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream hover:bg-mustard"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[18px] text-center text-[13px] font-bold tabular-nums">
                    {entry.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(entry.key, 1)}
                    aria-label="Увеличить"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream hover:bg-mustard"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <form onSubmit={handleCheckout} noValidate className="mt-4 space-y-2.5">
        <div className="grid grid-cols-2 gap-1.5 rounded-full bg-paper p-1">
          <button
            type="button"
            onClick={() => setFulfillmentType("DELIVERY")}
            className={`h-9 rounded-full text-[13px] font-semibold ${
              fulfillmentType === "DELIVERY" ? "bg-ink text-cream" : "text-ink-muted"
            }`}
          >
            Доставка
          </button>
          <button
            type="button"
            onClick={() => setFulfillmentType("PICKUP")}
            className={`h-9 rounded-full text-[13px] font-semibold ${
              fulfillmentType === "PICKUP" ? "bg-ink text-cream" : "text-ink-muted"
            }`}
          >
            Самовывоз
          </button>
        </div>

        <input
          type="text"
          placeholder="Имя *"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/50 px-3.5 text-[14.5px]"
          required
        />
        <input
          type="tel"
          inputMode="tel"
          placeholder="Телефон *"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/50 px-3.5 text-[14.5px]"
          required
        />
        {fulfillmentType === "DELIVERY" && (
          <input
            type="text"
            placeholder="Адрес доставки *"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/50 px-3.5 text-[14.5px]"
            required
          />
        )}
        <input
          type="text"
          placeholder="Комментарий"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="h-11 w-full rounded-[12px] border border-ink/15 bg-cream/50 px-3.5 text-[14.5px]"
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
              className={`h-9 rounded-[10px] border text-[12.5px] font-semibold ${
                paymentMethod === pm.id
                  ? "border-ink bg-mustard text-ink"
                  : "border-ink/15 bg-cream/50 text-ink-muted"
              }`}
            >
              {pm.label}
            </button>
          ))}
        </div>

        <div className="ticket-divider pt-3 text-[14px]">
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
          <p role="alert" className="rounded-[10px] border border-tomato/40 bg-tomato/10 px-3 py-2 text-[13px] font-medium text-tomato-text">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={cart.length === 0}
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-tomato text-[15px] font-bold text-ink hover:bg-[#ff5e40] disabled:opacity-50"
        >
          {isDemo ? "Оформить демо-заказ" : "Оформить в WhatsApp"}
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream pb-24 lg:pb-16">
      {isDemo && (
        <div className="border-b border-ink/12 bg-mustard">
          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
            <p className="text-[13px] font-bold text-ink">
              Свободное демо · Заказы не отправляются в реальный WhatsApp
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-ink/20 bg-cream px-3 text-[12.5px] font-semibold text-ink hover:bg-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Сбросить демо
              </button>
              <Link
                href="/"
                className="inline-flex h-8 items-center gap-1 rounded-full bg-ink px-3 text-[12.5px] font-semibold text-cream hover:bg-ink-soft"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                На сайт
              </Link>
            </div>
          </div>
        </div>
      )}

      <header className="border-b border-ink/10 bg-cream">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-display text-[22px] font-black tracking-[-0.03em] text-ink sm:text-[28px]">
                {tenant.name}
              </h1>
              {isDemo && (
                <span className="rounded-full bg-tomato px-2.5 py-0.5 text-[11px] font-bold text-ink">
                  DEMO
                </span>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-ink-muted">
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

          <div className="flex items-center gap-3">
            <ContactIcons
              size="sm"
              phone={tenant.phone}
              whatsapp={tenant.whatsapp}
              instagramLabel={tenant.instagram}
              instagramUrl={`https://www.instagram.com/${tenant.instagram.replace(/^@/, "")}/`}
            />
            {!isDemo && (
              <Link href="/" className="hidden sm:inline-flex" aria-label="СВОЙ">
                <BrandMark size="sm" />
              </Link>
            )}
          </div>
        </div>

        {/* Переключатель всех функций прямо внутри /demo */}
        {isDemo && (
          <div className="mx-auto max-w-[1240px] px-4 pb-3 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {[
                { id: "menu" as const, label: "Меню", icon: ShoppingBag },
                { id: "orders" as const, label: `Заказы (${orders.length})`, icon: Send },
                { id: "guests" as const, label: `Гости (${guests.length})`, icon: Users },
                { id: "manage" as const, label: "Админка", icon: SlidersHorizontal },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold transition-colors sm:h-10 sm:gap-2 sm:px-4 sm:text-[13.5px] ${
                      tab === t.id
                        ? "bg-ink text-cream"
                        : "border border-ink/15 bg-paper text-ink hover:bg-paper-deep"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Вкладка 1: Меню и оформление */}
      {(!isDemo || tab === "menu") && (
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-4 pt-6 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`h-10 shrink-0 rounded-full px-4 text-[13.5px] font-semibold ${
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
                  className={`h-10 shrink-0 rounded-full px-4 text-[13.5px] font-semibold ${
                    activeCategory === cat.id ? "bg-ink text-cream" : "border border-ink/15 bg-paper text-ink"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className={`flex flex-col overflow-hidden rounded-[20px] border border-ink/10 bg-white ${
                    !item.available ? "opacity-55" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                    <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                    {!item.available && (
                      <span className="absolute top-3 left-3 rounded-full bg-ink px-3 py-1 text-[11.5px] font-bold text-cream">
                        Стоп-лист
                      </span>
                    )}
                    {item.weight && (
                      <span className="absolute right-3 bottom-3 rounded-full bg-ink/80 px-2.5 py-0.5 text-[11.5px] font-semibold text-cream">
                        {item.weight}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h2 className="font-display text-[16.5px] font-bold text-ink">{item.name}</h2>
                    <p className="mt-1 flex-1 text-[13.5px] leading-[1.45] text-ink-muted">
                      {item.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="font-display text-[17px] font-extrabold tabular-nums text-ink">
                        {formatKzt(item.price)}
                      </span>
                      <button
                        type="button"
                        disabled={!item.available}
                        onClick={() => openDish(item)}
                        className="inline-flex h-10 items-center gap-1 rounded-full bg-tomato px-4 text-[13.5px] font-bold text-ink hover:bg-[#ff5e40] disabled:bg-paper-deep disabled:text-ink-muted"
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

          <aside className="hidden space-y-4 lg:col-span-5 lg:block xl:col-span-4">
            <div className="sticky top-6 space-y-4">
              {cartPanel}
              {isDemo && (
                <div className="on-dark rounded-[20px] bg-ink p-5 text-cream">
                  <p className="flex items-center gap-2 text-[12.5px] font-bold text-mustard">
                    <MessageCircle className="h-4 w-4" />
                    <Send className="h-3.5 w-3.5 text-tomato-on-dark" />
                    Что получит владелец
                  </p>
                  <pre className="mt-3 whitespace-pre-wrap rounded-[12px] bg-ink-soft p-3 font-sans text-[12px] leading-[1.55] text-cream/95">
                    {ownerPreviewText}
                  </pre>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Вкладка 2: Входящие заказы (демо) */}
      {isDemo && tab === "orders" && (
        <div className="mx-auto max-w-[1000px] space-y-4 px-4 pt-6 sm:px-6 lg:px-8">
          {orders.map((order) => (
            <article key={order.id} className="rounded-[20px] border border-ink/12 bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/demo/order/?id=${encodeURIComponent(order.id)}`}
                      className="font-display text-[18px] font-extrabold text-ink hover:text-tomato-text"
                    >
                      #{order.orderNumber}
                    </Link>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[12px] font-bold ${
                        ORDER_STATUS_STYLES[order.status]
                      }`}
                    >
                      {ORDER_STATUS_LABELS[order.status]}
                    </span>
                    <span className="text-[12.5px] text-ink-muted">
                      {formatDateTimeRu(order.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-ink-muted">
                    {order.customerName} · {order.customerPhone} ·{" "}
                    {order.fulfillmentType === "DELIVERY" ? order.address || "Доставка" : "Самовывоз"}
                  </p>
                </div>
                <span className="font-display text-[19px] font-black tabular-nums text-ink">
                  {formatKzt(order.total)}
                </span>
              </div>
              <p className="mt-2.5 text-[14px] text-ink/85">
                {order.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}
              </p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {DEMO_STATUSES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => changeOrderStatus(order.id, st)}
                    className={`h-8.5 rounded-full border px-3 text-[12px] font-semibold ${
                      order.status === st
                        ? "border-ink bg-ink text-cream"
                        : "border-ink/15 bg-paper text-ink hover:bg-mustard"
                    }`}
                  >
                    {ORDER_STATUS_LABELS[st]}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Вкладка 3: База гостей */}
      {isDemo && tab === "guests" && (
        <div className="mx-auto max-w-[1000px] px-4 pt-6 sm:px-6 lg:px-8">
          <div className="overflow-x-auto rounded-[20px] border border-ink/12 bg-white">
            <table className="w-full min-w-[560px] text-left text-[14.5px]">
              <thead className="border-b border-ink/10 bg-paper/60 text-[13px] text-ink-muted">
                <tr>
                  <th className="py-3.5 pl-5 pr-3">Гость</th>
                  <th className="px-3 py-3.5">Телефон</th>
                  <th className="px-3 py-3.5">Заказов</th>
                  <th className="px-3 py-3.5">Сумма</th>
                  <th className="py-3.5 pl-3 pr-5">Последний</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {guests.map((g) => (
                  <tr key={g.phone}>
                    <td className="py-3.5 pl-5 pr-3 font-semibold text-ink">{g.name}</td>
                    <td className="px-3 py-3.5 tabular-nums text-ink-muted">{g.phone}</td>
                    <td className="px-3 py-3.5 font-bold tabular-nums">{g.count}</td>
                    <td className="px-3 py-3.5 font-bold tabular-nums">{formatKzt(g.total)}</td>
                    <td className="py-3.5 pl-3 pr-5 text-ink-muted">{formatDateTimeRu(g.lastAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Вкладка 4: Админка меню (стоп-лист + цены) и аналитика */}
      {isDemo && tab === "manage" && (
        <div className="mx-auto max-w-[1000px] space-y-6 px-4 pt-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-[20px] border border-ink/10 bg-white p-5">
              <p className="text-[13px] text-ink-muted">Заказов</p>
              <p className="mt-1 font-display text-[28px] font-black tabular-nums text-ink">
                {activeOrders.length}
              </p>
            </div>
            <div className="rounded-[20px] border border-ink/10 bg-white p-5">
              <p className="text-[13px] text-ink-muted">Выручка</p>
              <p className="mt-1 font-display text-[28px] font-black tabular-nums text-ink">
                {formatKzt(totalRevenue)}
              </p>
            </div>
            <div className="rounded-[20px] border border-ink/10 bg-ink p-5 text-cream">
              <p className="flex items-center gap-1.5 text-[13px] text-ink-on-dark-muted">
                <BarChart3 className="h-3.5 w-3.5" /> Средний чек
              </p>
              <p className="mt-1 font-display text-[28px] font-black tabular-nums text-mustard">
                {formatKzt(avgCheck)}
              </p>
            </div>
          </div>

          <section className="rounded-[20px] border border-ink/12 bg-white p-5">
            <h2 className="font-display text-[18px] font-bold text-ink">
              Цены и стоп-лист (проверьте — сразу обновится во вкладке «Меню»)
            </h2>
            <div className="mt-4 divide-y divide-ink/10">
              {menuItems.map((item) => (
                <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <img src={item.imageUrl} alt={item.name} className="h-12 w-12 rounded-[10px] object-cover" />
                    <span className="font-semibold text-ink">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      aria-label={`Цена ${item.name}`}
                      value={item.price}
                      onChange={(e) => updateItemPrice(item.id, Number(e.target.value))}
                      className="h-9 w-24 rounded-[10px] border border-ink/15 bg-cream px-2.5 text-[14px] font-bold tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => toggleStopList(item.id)}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-semibold ${
                        item.available
                          ? "border-ink/15 bg-paper text-ink"
                          : "border-tomato bg-tomato/20 text-tomato-text"
                      }`}
                    >
                      {item.available ? <><EyeOff className="h-3.5 w-3.5" /> В стоп</> : <><Eye className="h-3.5 w-3.5" /> Вернуть</>}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Мобильная кнопка корзины на вкладке меню */}
      {(!isDemo || tab === "menu") && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/95 px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setMobileCartOpen(true)}
            className="flex h-[52px] w-full items-center justify-between rounded-full bg-tomato px-6 text-[15px] font-bold text-ink"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Корзина ({cartCount})
            </span>
            <span className="tabular-nums">{formatKzt(total)}</span>
          </button>
        </div>
      )}

      {mobileCartOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-ink/50 lg:hidden">
          <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-[24px] bg-cream p-4">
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
          <div className="w-full max-w-[460px] rounded-[24px] bg-cream p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mustard text-ink">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h2 className="font-display text-[19px] font-extrabold text-ink">
                Заказ #{placedCaseOrder.orderNumber} готов
              </h2>
            </div>
            <pre className="mt-4 whitespace-pre-wrap rounded-[14px] bg-white p-4 font-sans text-[13px] leading-[1.55] text-ink">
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
          <div role="dialog" aria-modal="true" className="max-h-[90vh] w-full max-w-[460px] overflow-y-auto rounded-[24px] bg-cream p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[19px] font-extrabold text-ink">{modalItem.name}</h2>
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
            <div className="mt-5 space-y-4">
              {modalItem.modifierGroups.map((grp) => (
                <fieldset key={grp.id}>
                  <legend className="text-[14px] font-bold text-ink">
                    {grp.name} {grp.required && <span className="text-tomato-text">· обязательно</span>}
                  </legend>
                  <div className="mt-2 space-y-2">
                    {grp.modifiers.map((mod) => {
                      const active = (selectedMods[grp.id] || []).includes(mod.id);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => toggleModifier(grp, mod.id)}
                          className={`flex h-11 w-full items-center justify-between rounded-[12px] border px-4 text-[14px] font-medium ${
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
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-tomato text-[15px] font-bold text-ink hover:bg-[#ff5e40]"
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
