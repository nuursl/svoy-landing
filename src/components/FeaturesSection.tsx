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
}

const FEATURES: FeatureItem[] = [
  {
    title: "Сайт-меню",
    description: "Меню с фото, модификаторами, корзиной и оплатой. Открывается по ссылке — приложение не нужно.",
    icon: Smartphone,
  },
  {
    title: "WhatsApp-заказы",
    description: "Гость оформляет заказ, вы получаете готовый текст в WhatsApp без долгой переписки.",
    icon: MessageCircle,
  },
  {
    title: "Telegram-уведомления",
    description: "Новый заказ приходит карточкой с составом, адресом и суммой. Ничего не теряется.",
    icon: Send,
  },
  {
    title: "Доставка и самовывоз",
    description: "Зоны доставки, стоимость, минимальная сумма и время готовки.",
    icon: Bike,
  },
  {
    title: "Админка",
    description: "Меняйте цены, фото и стоп-лист сами. Без программиста.",
    icon: SlidersHorizontal,
  },
  {
    title: "База гостей",
    description: "История заказов, повторные продажи, бонусы и рассылки.",
    icon: Users,
  },
  {
    title: "Аналитика",
    description: "Сколько заказов, выручка, средний чек и лучшие блюда.",
    icon: BarChart3,
  },
  {
    title: "Оплата",
    description: "Kaspi, карта, наличные.",
    icon: CreditCard,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="border-y border-ink/10 bg-paper py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="heading-section max-w-[18ch] text-balance text-ink">
            Всё для прямых заказов
          </h2>
          <p className="max-w-[36ch] text-[15.5px] leading-[1.5] text-ink-muted">
            Без сложных настроек и IT-отдела. Работает на любом телефоне.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delayMs={(index % 4) * 40}>
                <article className="flex h-full flex-col rounded-[20px] border border-ink/10 bg-cream p-6 transition-colors duration-200 hover:border-ink/25">
                  <div
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-ink text-cream"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="mt-5 font-display text-[16.5px] font-bold leading-snug tracking-[-0.02em] text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.52] text-ink-muted">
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
