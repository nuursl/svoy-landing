import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(10, "Введите корректный номер телефона")
  .max(24, "Слишком длинный номер")
  .refine((v) => v.replace(/\D/g, "").length >= 10, "Минимум 10 цифр");

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(80),
  phone: phoneSchema,
  city: z.string().trim().max(80).optional().default(""),
  pointsCount: z.enum(["1", "2–3", "4+"]).optional().default("1"),
  source: z.string().trim().max(40).optional().default("landing"),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Укажите ваше имя").max(80),
  phone: phoneSchema,
  email: z.string().trim().email("Введите корректный email").toLowerCase(),
  password: z
    .string()
    .min(8, "Пароль должен быть не короче 8 символов")
    .max(100),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Введите корректный email").toLowerCase(),
  password: z.string().min(1, "Введите пароль").max(100),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Введите корректный email").toLowerCase(),
});

export const onboardingSchema = z.object({
  name: z.string().trim().min(2, "Укажите название заведения").max(80),
  city: z.string().trim().min(2, "Укажите город").max(60),
  address: z.string().trim().max(160).optional().default(""),
  phone: phoneSchema,
  whatsapp: z.string().trim().max(24).optional().default(""),
  instagram: z.string().trim().max(100).optional().default(""),
  cuisine: z.string().trim().max(60).optional().default("Фастфуд"),
  deliveryEnabled: z.boolean().default(true),
  pickupEnabled: z.boolean().default(true),
  dineInEnabled: z.boolean().default(false),
  deliveryZones: z.array(z.string().trim().min(1).max(80)).max(20).optional().default([]),
  minOrder: z.coerce.number().int().min(0).max(1000000).default(2000),
  deliveryFee: z.coerce.number().int().min(0).max(100000).default(800),
  avgPrepMinutes: z.coerce.number().int().min(5).max(240).default(35),
  onboardingMenuSource: z.string().trim().max(300).optional().default(""),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9][a-z0-9-]{1,46}[a-z0-9]$/, "Slug: 3–48 латинских букв, цифр или дефис"),
});

export const orderItemInputSchema = z.object({
  menuItemId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(50),
  modifierIds: z.array(z.string()).max(20).optional().default([]),
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2, "Укажите имя").max(80),
  customerPhone: phoneSchema,
  fulfillmentType: z.enum(["DELIVERY", "PICKUP"]),
  address: z.string().trim().max(200).optional().default(""),
  comment: z.string().trim().max(300).optional().default(""),
  paymentMethod: z.enum(["KASPI", "CARD", "CASH"]).default("KASPI"),
  items: z.array(orderItemInputSchema).min(1, "Корзина пуста").max(40),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(["NEW", "PREPARING", "DELIVERING", "COMPLETED", "CANCELLED"]),
});

export const categorySchema = z.object({
  name: z.string().trim().min(1, "Введите название категории").max(60),
  sortOrder: z.coerce.number().int().min(0).max(1000).optional().default(0),
});

export const modifierOptionSchema = z.object({
  name: z.string().trim().min(1).max(60),
  priceDelta: z.coerce.number().int().min(0).max(100000).default(0),
});

export const modifierGroupSchema = z.object({
  name: z.string().trim().min(1).max(60),
  required: z.boolean().default(false),
  multiSelect: z.boolean().default(false),
  modifiers: z.array(modifierOptionSchema).min(1).max(15),
});

export const menuItemSchema = z.object({
  categoryId: z.string().min(1, "Выберите категорию"),
  name: z.string().trim().min(2, "Укажите название блюда").max(80),
  description: z.string().trim().max(300).optional().default(""),
  price: z.coerce.number().int().min(0, "Цена не может быть отрицательной").max(500000),
  weight: z.string().trim().max(40).optional().default(""),
  imageUrl: z.string().trim().max(300).optional().default("/images/menu-burger.jpg"),
  available: z.boolean().optional().default(true),
  sortOrder: z.coerce.number().int().min(0).max(1000).optional().default(0),
  modifierGroups: z.array(modifierGroupSchema).max(6).optional(),
});

export const tenantSettingsSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  city: z.string().trim().min(2).max(60).optional(),
  address: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(24).optional(),
  whatsapp: z.string().trim().max(24).optional(),
  instagram: z.string().trim().max(120).optional(),
  cuisine: z.string().trim().max(60).optional(),
  description: z.string().trim().max(300).optional(),
  hours: z.string().trim().max(80).optional(),
  deliveryEnabled: z.boolean().optional(),
  pickupEnabled: z.boolean().optional(),
  dineInEnabled: z.boolean().optional(),
  deliveryZones: z.array(z.string().trim().min(1).max(80)).max(20).optional(),
  minOrder: z.coerce.number().int().min(0).max(1000000).optional(),
  deliveryFee: z.coerce.number().int().min(0).max(100000).optional(),
  avgPrepMinutes: z.coerce.number().int().min(5).max(240).optional(),
  paymentMethods: z.array(z.enum(["KASPI", "CARD", "CASH"])).min(1).optional(),
  telegramChatId: z.string().trim().max(64).optional(),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9][a-z0-9-]{1,46}[a-z0-9]$/, "Некорректный slug")
    .optional(),
});

export const adminUpdateTenantSchema = z.object({
  status: z.enum(["TRIAL", "ACTIVE", "SUSPENDED"]).optional(),
  plan: z.enum(["START", "PRO", "NETWORK"]).optional(),
  extendTrialDays: z.coerce.number().int().min(1).max(365).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export const adminUpdateLeadSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "CONVERTED", "ARCHIVED"]).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export const billingRequestSchema = z.object({
  plan: z.enum(["START", "PRO", "NETWORK"]),
  billingCycle: z.enum(["MONTH", "YEAR"]).default("MONTH"),
  comment: z.string().trim().max(300).optional().default(""),
});
