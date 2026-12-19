import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaFormSection } from "@/components/CtaFormSection";
import { ContactIcons } from "@/components/ContactIcons";

export const metadata: Metadata = {
  title: "Как подключиться за 48 часов",
  description:
    "Четыре простых шага от заявки на консультацию до прямых заказов в WhatsApp и Telegram без комиссии агрегаторов.",
  alternates: { canonical: "/how-it-works/" },
};

const STEPS = [
  {
    num: "01",
    title: "Заявка на консультацию",
    time: "2 минуты",
    text: "Посмотрите свободное демо и оставьте контакт — разберём ваш формат и экономию на комиссии.",
  },
  {
    num: "02",
    title: "Передаёте меню",
    time: "10 минут",
    text: "Отправьте ссылку на Instagram, PDF или фото блюд — остальное соберём сами.",
  },
  {
    num: "03",
    title: "Запуск под ключ",
    time: "до 48 часов",
    text: "Собираем витрину с фото и модификаторами, подключаем доставку/самовывоз, оплату, WhatsApp и Telegram.",
  },
  {
    num: "04",
    title: "Принимаете прямые заказы",
    time: "0% комиссии",
    text: "Делитесь ссылкой в Instagram, 2ГИС и на упаковке — постоянные гости заказывают напрямую.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-14 sm:py-20">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-muted">
              <Clock className="h-4 w-4 text-tomato-text" aria-hidden="true" />
              Запуск под ключ без IT-отдела
            </span>
            <h1 className="heading-hero mt-5 max-w-[15ch] text-ink">
              Как подключить свой канал заказов
            </h1>
            <p className="mt-5 max-w-[52ch] text-[17.5px] leading-[1.55] text-ink-muted">
              От консультации до первых прямых заказов — до 48 часов. Помогаем с меню, фото и настройкой уведомлений.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div key={s.num} className="rounded-[20px] border border-ink/10 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[38px] font-black leading-none text-tomato tabular-nums">
                      {s.num}
                    </span>
                    <span className="rounded-full bg-mustard px-2.5 py-1 text-[11.5px] font-bold text-ink">
                      {s.time}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-[18px] font-bold leading-snug text-ink">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.5] text-ink-muted">{s.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 rounded-[24px] border border-ink/10 bg-paper p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="font-display text-[22px] font-extrabold text-ink sm:text-[26px]">
                  Что понадобится от вас
                </h2>
                <ul className="mt-5 space-y-2.5 text-[15.5px] text-ink/85">
                  {[
                    "Название, адрес и график работы точки",
                    "Меню в любом виде: Instagram, PDF, фото или текст",
                    "Номер WhatsApp для получения заказов",
                    "Условия доставки и способы оплаты (Kaspi, карта, наличные)",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-tomato-text" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                <Link
                  href="/demo/"
                  className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-tomato px-7 text-[15.5px] font-bold text-ink hover:bg-[#ff5e40] sm:w-auto"
                >
                  Открыть демо
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#cta"
                  className="inline-flex h-12 w-full items-center justify-center rounded-full border border-ink/20 bg-cream px-7 text-[15px] font-semibold text-ink hover:bg-white sm:w-auto"
                >
                  Запросить консультацию
                </a>
                <ContactIcons size="md" />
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
