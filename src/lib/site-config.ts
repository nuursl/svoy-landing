/**
 * Единый конфиг контента лендинга «СВОЙ».
 * Замените значения здесь, чтобы быстро обновить бренд, контакты,
 * тарифы, ссылку на демо и кейс без правок в компонентах.
 */
export const SITE_CONFIG = {
  brandName: "СВОЙ",
  tagline: "Свой канал заказов для кафе и фастфуда в Казахстане",
  siteUrl: "https://cvoy.mooo.com", // Замените на ваш основной домен при переезде

  contacts: {
    // Формат без «+», пробелов и скобок — для ссылки wa.me
    whatsappPhone: "77000000000", // TODO: заменить на реальный номер WhatsApp
    whatsappDisplay: "+7 (700) 000-00-00", // TODO: отображаемый номер
    instagramHandle: "@svoy.kz", // TODO: заменить на реальный Instagram
    instagramUrl: "https://instagram.com/svoy.kz", // TODO: заменить на реальную ссылку
    telegramUrl: "https://t.me/svoy_kz_bot", // TODO: заменить на ваш Telegram
  },

  links: {
    demoUrl: "#demo", // TODO: заменить на ссылку живого демо-сайта
    caseSiteUrl: "https://example.com/burger-na-rayone", // TODO: заменить на ссылку кейса
    privacyUrl: "#privacy", // TODO: заменить на страницу политики конфиденциальности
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
        id: "start",
        name: "Start",
        monthlyPrice: 14_900,
        badge: null as string | null,
        highlight: false,
        description: "Для одной точки, чтобы быстро уйти от комиссии на повторных заказах.",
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
        id: "pro",
        name: "Pro",
        monthlyPrice: 24_900,
        badge: "Чаще выбирают",
        highlight: true,
        description: "Чтобы возвращать гостей снова и видеть реальную выручку по каждому блюду.",
        features: [
          "Всё из тарифа Start",
          "Бонусы и программа лояльности",
          "Аналитика продаж и чека",
          "Промокоды и акции",
          "Свой домен (.kz / .com)",
          "Помощь с обновлением меню",
        ],
        cta: "Запустить Pro бесплатно",
      },
      {
        id: "network",
        name: "Network",
        monthlyPrice: 49_900,
        badge: null as string | null,
        highlight: false,
        description: "Для сетей на 2–5 точек с общей базой гостей и единым управлением.",
        features: [
          "Мультифилиал и зоны по точкам",
          "Интеграция с кассой (iiko / r_keeper)",
          "Единая база гостей и рассылки",
          "Индивидуальные роли для команды",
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
    cta: "Смотреть сайт",
    locationNote: "Алматы · 1 точка · плейсхолдер кейса",
  },
} as const;

export function formatKzt(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0") + "\u00A0₸";
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.contacts.whatsappPhone}?text=${encoded}`;
}
