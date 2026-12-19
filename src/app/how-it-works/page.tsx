import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, Instagram, MessageCircle, Phone, Rocket } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaFormSection } from "@/components/CtaFormSection";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Как подключиться за 48 часов",
  description:
    "Четыре простых шага от заявки до первых прямых заказов в WhatsApp и Telegram без комиссии агрегаторов.",
  alternates: { canonical: "/how-it-works" },
};

const STEPS = [
  {
    num: "01",
    title: "Заявка или регистрация",
    time: "2 минуты",
    text: "Оставьте контакт или создайте аккаунт сами — 14 дней бесплатно без привязки карты.",
  },
  {
    num: "02",
    title: "Передаёте меню",
    time: "10 минут",
    text: "Отправьте ссылку на Instagram, PDF, фото меню или просто заполните позиции в удобном кабинете.",
  },
  {
    num: "03",
    title: "Запуск под ключ за 48 часов",
    time: "до 48 часов",
    text: "Собираем витрину с фото и модификаторами, настраиваем доставку/самовывоз, оплату, WhatsApp и Telegram.",
  },
  {
    num: "04",
    title: "Принимаете прямые заказы",
    time: "0% комиссии",
    text: "Делитесь ссылкой в Instagram, 2ГИС и наклейках на пакетах — повторные гости заказывают у вас напрямую.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-1.5 text-[14px] font-medium text-ink">
              <Clock className="h-4 w-4 text-tomato-text" aria-hidden="true" />
              Запуск под ключ без IT-отдела
            </span>
            <h1 className="heading-hero mt-6 max-w-[15ch] text-ink">
              Как подключить свой канал заказов
            </h1>
            <p className="mt-5 max-w-[54ch] text-[18px] leading-[1.55] text-ink-muted">
              От заявки до первого заказа по вашей собственной ссылке — за
              48 часов. Помогаем с меню, фото и настройкой уведомлений.
            </p>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div
                  key={s.num}
                  className="flex flex-col rounded-[24px] border border-ink/10 bg-white/80 p-6 shadow-[0_12px_30px_-16px_rgba(20,20,20,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[44px] font-black leading-none text-tomato tabular-nums">
                      {s.num}
                    </span>
                    <span className="rounded-full bg-mustard px-3 py-1 text-[12px] font-bold text-ink">
                      {s.time}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-[19px] font-bold leading-snug text-ink">
                    {s.title}
                  </h2>
                  <p className="mt-2.5 text-[15.5px] leading-[1.55] text-ink-muted">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 rounded-[28px] border border-ink/10 bg-paper p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="font-display text-[24px] font-extrabold tracking-[-0.03em] text-ink sm:text-[30px]">
                  Что понадобится от вас
                </h2>
                <ul className="mt-5 space-y-3 text-[16px] text-ink/85">
                  {[
                    "Название, адрес и график работы точки",
                    "Меню в любом виде: Instagram, PDF, фото или текст",
                    "Номер WhatsApp для получения заказов",
                    "Условия доставки и способы оплаты (Kaspi, карта, наличные)",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-tomato-text" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5">
                <Link
                  href="/register"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-tomato px-7 text-[16px] font-semibold text-ink transition-colors hover:bg-[#ff5e40]"
                >
                  <Rocket className="h-5 w-5" />
                  Начать бесплатно (14 дней)
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex h-14 items-center justify-center rounded-full border border-ink/20 bg-cream px-7 text-[16px] font-semibold text-ink transition-colors hover:bg-white"
                >
                  Сначала посмотреть демо
                </Link>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-[14px] font-medium text-ink-muted">
                  <a href={SITE_CONFIG.contacts.phoneHref} className="inline-flex items-center gap-1.5 hover:text-ink">
                    <Phone className="h-4 w-4 text-tomato-text" />
                    {SITE_CONFIG.contacts.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl("Здравствуйте! Хочу подключиться к «СВОЙ».")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-ink"
                  >
                    <MessageCircle className="h-4 w-4 text-tomato-text" />
                    WhatsApp
                  </a>
                  <a
                    href={SITE_CONFIG.contacts.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-ink"
                  >
                    <Instagram className="h-4 w-4 text-tomato-text" />
                    {SITE_CONFIG.contacts.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CtaFormSection source="how-it-works" />
      </main>
      <Footer />
    </>
  );
}
