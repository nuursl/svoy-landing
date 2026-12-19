import {
  BarChart3,
  Bike,
  CreditCard,
  MessageCircle,
  Send,
  SlidersHorizontal,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";

interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
  accent?: "tomato" | "mustard" | "ink";
}

const FEATURES: FeatureItem[] = [
  {
    title: "Сайт-меню",
    description:
      "Красивое меню с фото, корзиной и оплатой. Открывается по ссылке — приложение не нужно.",
    icon: Smartphone,
    accent: "tomato",
  },
  {
    title: "WhatsApp-заказы",
    description:
      "Гость оформляет заказ, вы получаете готовый текст в WhatsApp. Без переписки и потерянных сообщений.",
    icon: MessageCircle,
    accent: "mustard",
  },
  {
    title: "Telegram-уведомления",
    description:
      "Новый заказ — карточка с составом, адресом и суммой. Ничего не теряется.",
    icon: Send,
    accent: "ink",
  },
  {
    title: "Доставка и самовывоз",
    description:
      "Зоны на карте, стоимость, минимальная сумма, время готовки.",
    icon: Bike,
    accent: "ink",
  },
  {
    title: "Админка",
    description: "Меняйте цены, фото и стоп-лист сами. Без программиста.",
    icon: SlidersHorizontal,
    accent: "ink",
  },
  {
    title: "База гостей",
    description:
      "История заказов, повторные продажи, бонусы и рассылки.",
    icon: Users,
    accent: "tomato",
  },
  {
    title: "Аналитика",
    description: "Сколько заказов, средний чек, лучшие блюда.",
    icon: BarChart3,
    accent: "ink",
  },
  {
    title: "Оплата",
    description: "Kaspi, карта, наличные.",
    icon: CreditCard,
    accent: "mustard",
  },
];

function getIconClasses(accent: FeatureItem["accent"]) {
  if (accent === "tomato") return "bg-tomato text-ink";
  if (accent === "mustard") return "bg-mustard text-ink";
  return "bg-ink text-cream";
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-y border-ink/10 bg-paper py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="heading-section max-w-[18ch] text-balance text-ink">
            Всё, что нужно для прямых заказов
          </h2>
          <p className="max-w-[36ch] text-[16px] leading-[1.5] text-ink-muted">
            Без сложных настроек и IT-отдела. Работает с первого дня на телефоне и ноутбуке.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-4">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delayMs={(index % 4) * 50}>
                <article className="flex h-full flex-col rounded-[22px] border border-ink/10 bg-cream p-6 shadow-[0_10px_28px_-14px_rgba(20,20,20,0.09)] transition-all duration-200 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_22px_40px_-16px_rgba(20,20,20,0.16)] sm:p-7">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-[14px] ${getIconClasses(
                      feature.accent
                    )}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-5.5 w-5.5" strokeWidth={2.1} />
                  </div>

                  <h3 className="mt-5 font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.52] text-ink-muted">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
