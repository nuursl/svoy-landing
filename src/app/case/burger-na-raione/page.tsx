import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CtaFormSection } from "@/components/CtaFormSection";

export const metadata: Metadata = {
  title: "Кейс «Бургер на Районе» — сайт за 2 часа, оплата через 27 часов",
  description:
    "Как фастфуд «Бургер на Районе» из Алматы запустил прямой приём заказов без комиссии агрегаторов.",
  alternates: { canonical: "/case/burger-na-raione" },
};

const CASE_GALLERY = [
  { src: "/images/case/burger.jpg", label: "Чизбургеры и двойные котлеты" },
  { src: "/images/case/combo.jpg", label: "Комбо на двоих" },
  { src: "/images/case/wings.jpg", label: "Картофель фри и закуски" },
  { src: "/images/case/drinks.jpg", label: "Охлаждённые напитки" },
] as const;

export default function BurgerCasePage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-12 sm:py-18 lg:py-22">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              На главную
            </Link>

            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex rounded-full bg-mustard px-3.5 py-1.5 text-[13px] font-bold text-ink">
                  Кейс · Алматы · 1 точка
                </span>
                <h1 className="heading-hero mt-5 text-ink">
                  «Бургер на Районе»
                </h1>
                <p className="mt-5 max-w-[48ch] text-[18px] leading-[1.55] text-ink-muted">
                  Небольшой бургерный формат в Алматы. Собрали сайт-меню с
                  модификаторами (обычный бургер / комбо / добавки), подключили
                  корзину, WhatsApp-уведомления и админку. Владелец сам меняет
                  цены, фото и стоп-лист без программиста.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-y border-ink/12 py-6">
                  <div>
                    <p className="font-display text-[26px] font-black text-tomato-text tabular-nums sm:text-[32px]">
                      2 ч
                    </p>
                    <p className="mt-1 text-[14px] text-ink-muted">сборка сайта</p>
                  </div>
                  <div>
                    <p className="font-display text-[26px] font-black text-tomato-text tabular-nums sm:text-[32px]">
                      27 ч
                    </p>
                    <p className="mt-1 text-[14px] text-ink-muted">до оплаты</p>
                  </div>
                  <div>
                    <p className="font-display text-[26px] font-black text-tomato-text tabular-nums sm:text-[32px]">
                      0 ₸
                    </p>
                    <p className="mt-1 text-[14px] text-ink-muted">комиссии</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/s/burger-na-raione"
                    className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-tomato px-7 text-[16px] font-semibold text-ink transition-colors hover:bg-[#ff5e40]"
                  >
                    Открыть живую витрину
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex h-14 items-center justify-center rounded-full border border-ink/20 bg-cream px-7 text-[16px] font-semibold text-ink transition-colors hover:bg-paper"
                  >
                    Хочу так же
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-ink shadow-[0_28px_60px_-22px_rgba(20,20,20,0.28)]">
                  <img
                    src="/images/case/hero.jpg"
                    alt="Бургеры и комбо — кейс Бургер на Районе"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 rounded-[28px] border border-ink/10 bg-paper p-6 sm:p-10 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-[22px] font-extrabold text-ink sm:text-[26px]">
                  Что настроили
                </h2>
                <ul className="mt-5 space-y-3 text-[16px] text-ink/85">
                  {[
                    "Категории: одинарные бургеры, двойные, закуски, напитки",
                    "Выбор варианта «Бургер / Комбо» (+1 200 ₸) и допов (сыр, халапеньо, соусы)",
                    "Корзина с доставкой или самовывозом и оплатой Kaspi / картой / наличными",
                    "Автоматическое формирование готового текста заказа для WhatsApp",
                    "Админка: цены, фото и стоп-лист меняются прямо со смартфона",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-tomato-text" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[22px] font-extrabold text-ink sm:text-[26px]">
                  Кадры витрины
                </h2>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {CASE_GALLERY.map((photo) => (
                    <figure
                      key={photo.src}
                      className="overflow-hidden rounded-[18px] border border-ink/10 bg-cream"
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="aspect-[4/3] w-full object-cover"
                      />
                      <figcaption className="px-3 py-2 text-[12.5px] font-medium text-ink-muted">
                        {photo.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CtaFormSection source="case-burger" />
      </main>
      <Footer />
    </>
  );
}
