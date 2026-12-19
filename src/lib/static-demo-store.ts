import {
  CASE_CATEGORIES,
  CASE_ITEMS,
  DEMO_CATEGORIES,
  DEMO_ITEMS,
  type SeedItem,
} from "./demo-data";
import { SITE_CONFIG } from "./site-config";

export interface StaticModifier {
  id: string;
  name: string;
  priceDelta: number;
}

export interface StaticModifierGroup {
  id: string;
  name: string;
  required: boolean;
  multiSelect: boolean;
  modifiers: StaticModifier[];
}

export interface StaticMenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  imageUrl: string;
  available: boolean;
  modifierGroups: StaticModifierGroup[];
}

export interface StaticOrder {
  id: string;
  orderNumber: number;
  tenantName: string;
  customerName: string;
  customerPhone: string;
  fulfillmentType: "DELIVERY" | "PICKUP";
  address: string;
  comment: string;
  paymentMethod: "KASPI" | "CARD" | "CASH";
  status: "NEW" | "PREPARING" | "DELIVERING" | "COMPLETED" | "CANCELLED";
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
  items: {
    id: string;
    name: string;
    unitPrice: number;
    quantity: number;
    modifiersJson: string;
    lineTotal: number;
  }[];
}

function buildStaticCatalog(
  prefix: string,
  cats: readonly string[],
  rawItems: SeedItem[]
) {
  const categories = cats.map((name, i) => ({
    id: `${prefix}-cat-${i}`,
    name,
  }));
  const catMap = new Map(categories.map((c) => [c.name, c.id]));

  const items: StaticMenuItem[] = rawItems.map((item, idx) => ({
    id: `${prefix}-item-${idx}`,
    categoryId: catMap.get(item.categoryName) || categories[0].id,
    name: item.name,
    description: item.description,
    price: item.price,
    weight: item.weight,
    imageUrl: item.imageUrl,
    available: item.available ?? true,
    modifierGroups: (item.modifierGroups || []).map((g, gIdx) => ({
      id: `${prefix}-grp-${idx}-${gIdx}`,
      name: g.name,
      required: g.required,
      multiSelect: g.multiSelect,
      modifiers: g.modifiers.map((m, mIdx) => ({
        id: `${prefix}-mod-${idx}-${gIdx}-${mIdx}`,
        name: m.name,
        priceDelta: m.priceDelta,
      })),
    })),
  }));

  return { categories, items };
}

export const DEMO_TENANT = {
  slug: "gril-i-doner",
  name: "Гриль & Донер",
  city: "Алматы",
  address: "ул. Абая, 44",
  phone: SITE_CONFIG.contacts.phoneDisplay,
  whatsapp: SITE_CONFIG.contacts.whatsappPhone,
  instagram: SITE_CONFIG.contacts.instagramHandle,
  hours: "10:00 – 23:30",
  deliveryEnabled: true,
  pickupEnabled: true,
  minOrder: 2000,
  deliveryFee: 800,
  avgPrepMinutes: 35,
  isDemo: true,
};

export const CASE_TENANT = {
  slug: "burger-na-raione",
  name: "Бургер на Районе",
  city: "Алматы",
  address: "г. Алматы",
  phone: SITE_CONFIG.contacts.phoneDisplay,
  whatsapp: SITE_CONFIG.contacts.whatsappPhone,
  instagram: SITE_CONFIG.contacts.instagramHandle,
  hours: "11:00 – 23:00",
  deliveryEnabled: true,
  pickupEnabled: true,
  minOrder: 1500,
  deliveryFee: 700,
  avgPrepMinutes: 30,
  isDemo: false,
};

export const DEMO_CATALOG = buildStaticCatalog("demo", DEMO_CATEGORIES, DEMO_ITEMS);
export const CASE_CATALOG = buildStaticCatalog("case", CASE_CATEGORIES, CASE_ITEMS);

const DEMO_ORDERS_KEY = "svoy_static_demo_orders_v1";

export function defaultDemoOrders(): StaticOrder[] {
  const now = Date.now();
  return [
    {
      id: "demo-1001",
      orderNumber: 1001,
      tenantName: DEMO_TENANT.name,
      customerName: "Айдар (демо)",
      customerPhone: "+7 701 000 00 11",
      fulfillmentType: "DELIVERY",
      address: "ул. Тимирязева, 37, кв. 12",
      comment: "Домофон 12#",
      paymentMethod: "KASPI",
      status: "PREPARING",
      subtotal: 7600,
      deliveryFee: 800,
      total: 8400,
      createdAt: new Date(now - 1000 * 60 * 35).toISOString(),
      items: [
        {
          id: "d1",
          name: "Донер говядина",
          unitPrice: 2800,
          quantity: 1,
          modifiersJson: JSON.stringify([{ name: "Острый соус", priceDelta: 200 }]),
          lineTotal: 3000,
        },
        {
          id: "d2",
          name: "Двойной смэш",
          unitPrice: 3600,
          quantity: 1,
          modifiersJson: "[]",
          lineTotal: 3600,
        },
        {
          id: "d3",
          name: "Айс-ти цитрус",
          unitPrice: 900,
          quantity: 1,
          modifiersJson: "[]",
          lineTotal: 900,
        },
      ],
    },
    {
      id: "demo-1002",
      orderNumber: 1002,
      tenantName: DEMO_TENANT.name,
      customerName: "Мадина (демо)",
      customerPhone: "+7 702 000 00 22",
      fulfillmentType: "PICKUP",
      address: "",
      comment: "Буду через 15 минут",
      paymentMethod: "CARD",
      status: "COMPLETED",
      subtotal: 6000,
      deliveryFee: 0,
      total: 6000,
      createdAt: new Date(now - 1000 * 60 * 180).toISOString(),
      items: [
        {
          id: "d4",
          name: "Шаурма с курицей",
          unitPrice: 2400,
          quantity: 2,
          modifiersJson: "[]",
          lineTotal: 4800,
        },
        {
          id: "d5",
          name: "Картофель фри",
          unitPrice: 1200,
          quantity: 1,
          modifiersJson: "[]",
          lineTotal: 1200,
        },
      ],
    },
  ];
}

export function loadDemoOrders(): StaticOrder[] {
  if (typeof window === "undefined") return defaultDemoOrders();
  try {
    const raw = window.localStorage.getItem(DEMO_ORDERS_KEY);
    if (!raw) return defaultDemoOrders();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : defaultDemoOrders();
  } catch {
    return defaultDemoOrders();
  }
}

export function saveDemoOrders(orders: StaticOrder[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DEMO_ORDERS_KEY, JSON.stringify(orders));
  } catch {}
}

export function resetDemoOrders(): StaticOrder[] {
  const initial = defaultDemoOrders();
  saveDemoOrders(initial);
  return initial;
}
