export interface SeedModifierGroup {
  name: string;
  required: boolean;
  multiSelect: boolean;
  modifiers: { name: string; priceDelta: number }[];
}

export interface SeedItem {
  categoryName: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  imageUrl: string;
  available?: boolean;
  modifierGroups?: SeedModifierGroup[];
}

export const DEMO_TENANT_SLUG = "gril-i-doner";
export const CASE_TENANT_SLUG = "burger-na-raione";

export const DEMO_CATEGORIES = ["Донеры и шаурма", "Бургеры", "Закуски", "Напитки"] as const;

export const DEMO_ITEMS: SeedItem[] = [
  {
    categoryName: "Донеры и шаурма",
    name: "Донер говядина",
    description: "Сочная говядина на углях, хрустящий огурец, красный лук, томат и чесночный соус в поджаренной лепёшке.",
    price: 2800,
    weight: "390 г",
    imageUrl: "/images/hero-doner.jpg",
    modifierGroups: [
      {
        name: "Размер",
        required: true,
        multiSelect: false,
        modifiers: [
          { name: "Классический", priceDelta: 0 },
          { name: "XL (+мясо)", priceDelta: 600 },
        ],
      },
      {
        name: "Добавки",
        required: false,
        multiSelect: true,
        modifiers: [
          { name: "Острый соус", priceDelta: 200 },
          { name: "Сыр чеддер", priceDelta: 300 },
          { name: "Без лука", priceDelta: 0 },
        ],
      },
    ],
  },
  {
    categoryName: "Бургеры",
    name: "Двойной смэш",
    description: "Две тонко прожаренные говяжьи котлеты с хрустящим краем, двойной чеддер, маринованные огурцы и фирменный томатный соус.",
    price: 3600,
    weight: "340 г",
    imageUrl: "/images/menu-burger.jpg",
    modifierGroups: [
      {
        name: "Соус и подача",
        required: false,
        multiSelect: true,
        modifiers: [
          { name: "Халапеньо", priceDelta: 250 },
          { name: "Доп. сыр", priceDelta: 350 },
          { name: "Сделать комбо (+фри и напиток)", priceDelta: 1500 },
        ],
      },
    ],
  },
  {
    categoryName: "Донеры и шаурма",
    name: "Шаурма с курицей",
    description: "Куриное филе гриль, фиолетовая капуста, свежие томаты, огурчики и фирменный чесночный соус.",
    price: 2400,
    weight: "370 г",
    imageUrl: "/images/menu-shawarma.jpg",
    modifierGroups: [
      {
        name: "Добавки",
        required: false,
        multiSelect: true,
        modifiers: [
          { name: "Сырный лаваш", priceDelta: 300 },
          { name: "Халапеньо", priceDelta: 200 },
          { name: "Без огурцов", priceDelta: 0 },
        ],
      },
    ],
  },
  {
    categoryName: "Закуски",
    name: "Картофель фри",
    description: "Хрустящий золотистый картофель со щепоткой копчёной паприки и морской соли.",
    price: 1200,
    weight: "180 г",
    imageUrl: "/images/menu-fries.jpg",
    modifierGroups: [
      {
        name: "Соус к картофелю",
        required: false,
        multiSelect: true,
        modifiers: [
          { name: "Сырный соус", priceDelta: 200 },
          { name: "Кетчуп томатный", priceDelta: 150 },
          { name: "Чесночный с зеленью", priceDelta: 200 },
        ],
      },
    ],
  },
  {
    categoryName: "Напитки",
    name: "Айс-ти цитрус",
    description: "Освежающий домашний чай со льдом, свежим апельсином и мятой.",
    price: 900,
    weight: "400 мл",
    imageUrl: "/images/menu-drink.jpg",
    modifierGroups: [
      {
        name: "Лёд",
        required: false,
        multiSelect: false,
        modifiers: [
          { name: "Со льдом", priceDelta: 0 },
          { name: "Без льда", priceDelta: 0 },
        ],
      },
    ],
  },
];

export const CASE_CATEGORIES = ["Одинарные бургеры", "Двойные бургеры", "Закуски", "Напитки"] as const;

export const CASE_ITEMS: SeedItem[] = [
  {
    categoryName: "Одинарные бургеры",
    name: "Чизбургер куриный",
    description: "Куриный чизбургер с сочной котлетой и сыром.",
    price: 1590,
    weight: "210 г",
    imageUrl: "/images/case/burger.jpg",
    modifierGroups: [
      {
        name: "Формат",
        required: true,
        multiSelect: false,
        modifiers: [
          { name: "Бургер", priceDelta: 0 },
          { name: "Комбо (+фри, соус, напиток)", priceDelta: 1200 },
        ],
      },
      {
        name: "Добавить",
        required: false,
        multiSelect: true,
        modifiers: [
          { name: "Сыр чеддер", priceDelta: 150 },
          { name: "Халапеньо", priceDelta: 150 },
          { name: "Сырный соус", priceDelta: 150 },
        ],
      },
    ],
  },
  {
    categoryName: "Одинарные бургеры",
    name: "Чизбургер говяжий",
    description: "Говяжий чизбургер с котлетой на гриле и сыром.",
    price: 1790,
    weight: "220 г",
    imageUrl: "/images/case/burger.jpg",
    modifierGroups: [
      {
        name: "Формат",
        required: true,
        multiSelect: false,
        modifiers: [
          { name: "Бургер", priceDelta: 0 },
          { name: "Комбо (+фри, соус, напиток)", priceDelta: 1200 },
        ],
      },
    ],
  },
  {
    categoryName: "Двойные бургеры",
    name: "Чизбургер говяжий X2 котлета",
    description: "Двойная говяжья котлета, расплавленный сыр и фирменный соус.",
    price: 2290,
    weight: "310 г",
    imageUrl: "/images/case/burger.jpg",
  },
  {
    categoryName: "Двойные бургеры",
    name: "Комбо на двоих",
    description: "Говяжий и куриный чизбургеры, два фри, два соуса и два напитка.",
    price: 5490,
    weight: "Сет",
    imageUrl: "/images/case/combo.jpg",
  },
  {
    categoryName: "Закуски",
    name: "Фри",
    description: "Золотистый картофель фри, хрустящий снаружи и мягкий внутри.",
    price: 690,
    weight: "150 г",
    imageUrl: "/images/case/wings.jpg",
    modifierGroups: [
      {
        name: "Соус",
        required: false,
        multiSelect: true,
        modifiers: [
          { name: "Сырный соус", priceDelta: 150 },
          { name: "Кетчуп", priceDelta: 150 },
          { name: "Барбекю", priceDelta: 150 },
        ],
      },
    ],
  },
  {
    categoryName: "Напитки",
    name: "Кола 0.5 л",
    description: "Охлаждённый газированный напиток.",
    price: 590,
    weight: "500 мл",
    imageUrl: "/images/case/drinks.jpg",
  },
];
