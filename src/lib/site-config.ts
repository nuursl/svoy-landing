/**
 * Единый конфиг контента и жёстких контактных данных SaaS «СВОЙ».
 */
export const SITE_CONFIG = {
  brandName: "СВОЙ",
  tagline: "Свой канал заказов для кафе и фастфуда в Казахстане",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://cvoy.mooo.com",
  demoSlug: "gril-i-doner",
  caseSlug: "burger-na-raione",

  contacts: {
    phoneDisplay: "+7 778 597 03 37",
    phoneHref: "tel:+77785970337",
    whatsappPhone: "77785970337",
    whatsappUrl: "https://wa.me/77785970337",
    instagramHandle: "@svoy_kazakhstan",
    instagramUrl: "https://www.instagram.com/svoy_kazakhstan/",
    supportEmail: "support@cvoy.mooo.com",
  },

  links: {
    demoUrl: "/demo",
    demoCabinetUrl: "/demo/cabinet",
    caseUrl: "/case/burger-na-raione",
    caseStorefrontUrl: "/s/burger-na-raione",
    pricingUrl: "/pricing",
    howItWorksUrl: "/how-it-works",
    contactsUrl: "/contacts",
    privacyUrl: "/privacy",
    termsUrl: "/terms",
    loginUrl: "/login",
    registerUrl: "/register",
    cabinetUrl: "/cabinet",
    adminUrl: "/admin",
  },

  hero: {
    badge: "Для кафе и фастфуда в Казахстане",
    title: "Ваши заказы. Ваши гости. Ваша прибыль.",
    subtitle:
      "Сайт-меню, WhatsApp и админка, чтобы принимать заказы напрямую. Без комиссии агрегаторов. Запуск за 48 часов.",
    primaryCta: "Запустить бесплатно",
    secondaryCta: "Смотреть демо",
    microProof: ["0% комиссии", "14 дней бесплатно", "Поддержка RU/KZ"],
    floatingOrder: {
      title: "Новый заказ",
      amount: "8 400 ₸",
      type: "Доставка",
      time: "только что",
      items: "2× Донер классик, Картофель фри, Айс-ти",
    },
  },

  pricing: {
    setupFee: 10_000,
    trialDays: 14,
    annualDiscount: 0.15,
    plans: [
      {
        id: "START" as const,
        name: "Start",
        monthlyPrice: 14_900,
        badge: null as string | null,
        highlight: false,
        description:
          "Для одной точки, чтобы быстро уйти от комиссии на повторных заказах.",
        features: [
          "Сайт-меню с фото и корзиной",
          "Заказы в WhatsApp",
          "Уведомления в Telegram",
          "Доставка и самовывоз",
          "Удобная админка и стоп-лист",
          "Поддержка RU/KZ",
        ],
        cta: "Попробовать 14 дней",
      },
      {
        id: "PRO" as const,
        name: "Pro",
        monthlyPrice: 24_900,
        badge: "Чаще выбирают",
        highlight: true,
        description:
          "Чтобы возвращать гостей снова и видеть реальную выручку по каждому блюду.",
        features: [
          "Всё из тарифа Start",
          "База гостей и история заказов",
          "Аналитика продаж и среднего чека",
          "Модификаторы и допы к блюдам",
          "Свой домен при подключении",
          "Помощь с обновлением меню",
        ],
        cta: "Запустить Pro бесплатно",
      },
      {
        id: "NETWORK" as const,
        name: "Network",
        monthlyPrice: 49_900,
        badge: null as string | null,
        highlight: false,
        description:
          "Для сетей на 2–5 точек с единым управлением и приоритетной поддержкой.",
        features: [
          "Мультифилиал и зоны по точкам",
          "Выгрузка и помощь с интеграцией кассы",
          "Единая база гостей",
          "Роли для управляющих",
          "Приоритетная поддержка",
          "Персональный запуск за 48 часов",
        ],
        cta: "Обсудить подключение",
      },
    ],
  },

  caseStudy: {
    label: "Первый запуск",
    title: "Первый запуск: 2 часа на сайт, 27 часов до оплаты",
    text: "«Бургер на Районе» — фастфуд из Алматы. Собрали сайт-меню, подключили WhatsApp и админку. Владелец сам меняет цены и фото.",
    stats: [
      { value: "2 часа", label: "сборка" },
      { value: "27 часов", label: "до оплаты" },
      { value: "0 ₸", label: "комиссии с заказов" },
    ],
    cta: "Читать кейс",
    locationNote: "Алматы · 1 точка · реальный кейс",
  },
} as const;

export function formatKzt(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0") + "\u00A0₸";
}

export function buildWhatsAppUrl(message?: string, phone?: string): string {
  const digits = (phone || SITE_CONFIG.contacts.whatsappPhone).replace(/\D/g, "");
  const cleanPhone = digits.startsWith("8") && digits.length === 11
    ? `7${digits.slice(1)}`
    : digits || SITE_CONFIG.contacts.whatsappPhone;
  if (!message) return `https://wa.me/${cleanPhone}`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildPhoneHref(phone?: string): string {
  const raw = (phone || SITE_CONFIG.contacts.phoneDisplay).replace(/[^\d+]/g, "");
  return raw ? `tel:${raw.startsWith("+") ? raw : `+${raw}`}` : SITE_CONFIG.contacts.phoneHref;
}

export function formatDateTimeRu(iso: string | Date): string {
  const d = typeof iso === "string" ? new Date(iso) : iso;
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Almaty",
  }).format(d);
}
