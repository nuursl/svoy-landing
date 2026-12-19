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
  alternates: { canonical: "/case/burger-na-raione/" },
};

const CASE_GALLERY = [
  { src: "/images/case/burger.jpg", label: "Чизбургеры и двойные котлеты" },
  { src: "/images/case/combo.jpg", label: "Комбо на двоих" },
  { src: "/images/case/wings.jpg", label: "Картофель фри и закуски" },
  { src: "/images/case/drinks.jpg", label: "Напитки" },
] as const;

export default function BurgerCasePage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream py-12 sm:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" />
              На главную
            </Link>

            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex rounded-full bg-mustard px-3 py-1 text-[12.5px] font-bold text-ink">
                  Алматы · 1 точка
                </span>
                <h1 className="heading-hero mt-4 text-ink">«Бургер на Районе»</h1>
                <p className="mt-4 max-w-[48ch] text-[17px] leading-[1.55] text-ink-muted">
                  Собрали сайт-меню с модификаторами (бургер / комбо / добавки),
                  корзиной, WhatsApp-уведомлениями и админкой. Владелец сам меняет
                  цены, фото и стоп-лист без программиста.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-y border-ink/12 py-5">
                  <div>
                    <p className="font-display text-[24px] font-black text-tomato-text tabular-nums sm:text-[30px]">2 ч</p>
                    <p className="mt-1 text-[13.5px] text-ink-muted">сборка</p>
                  </div>
                  <div>
                    <p className="font-display text-[24px] font-black text-tomato-text tabular-nums sm:text-[30px]">27 ч</p>
                    <p className="mt-1 text-[13.5px] text-ink-muted">до оплаты</p>
                  </div>
                  <div>
                    <p className="font-display text-[24px] font-black text-tomato-text tabular-nums sm:text-[30px]">0 ₸</p>
                    <p className="mt-1 text-[13.5px] text-ink-muted">комиссии</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/s/burger-na-raione/"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-tomato px-6 text-[15px] font-bold text-ink hover:bg-[#ff5e40]"
                  >
                    Открыть витрину
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="#cta"
                    className="inline-flex h-12 items-center rounded-full border border-ink/20 bg-cream px-6 text-[15px] font-semibold text-ink hover:bg-paper"
                  >
                    Получить консультацию
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[24px] border border-ink/10 bg-ink">
                  <img
                    src="/images/case/hero.jpg"
                    alt="Бургеры и комбо — кейс Бургер на Районе"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 rounded-[24px] border border-ink/10 bg-paper p-6 sm:p-10 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-[21px] font-extrabold text-ink">Что настроили</h2>
                <ul className="mt-4 space-y-2.5 text-[15.5px] text-ink/85">
                  {[
                    "Категории: одинарные, двойные бургеры, закуски, напитки",
                    "Модификаторы: Бургер / Комбо (+1 200 ₸) и допы (сыр, халапеньо, соусы)",
                    "Доставка / самовывоз и оплата Kaspi / карта / наличные",
                    "Автоматический готовый текст заказа в WhatsApp",
                    "Простая админка цен, фото и стоп-листа",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-tomato-text" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {CASE_GALLERY.map((photo) => (
                  <figure key={photo.src} className="overflow-hidden rounded-[16px] border border-ink/10 bg-cream">
                    <img src={photo.src} alt={photo.label} className="aspect-[4/3] w-full object-cover" />
                    <figcaption className="px-3 py-2 text-[12px] font-medium text-ink-muted">
                      {photo.label}
                    </figcaption>
                  </figure>
                ))}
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
