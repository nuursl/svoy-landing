import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PricingSection } from "@/components/PricingSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaFormSection } from "@/components/CtaFormSection";
import { Footer } from "@/components/Footer";
import { MobileStickyCta } from "@/components/MobileStickyCta";

export const metadata: Metadata = {
  title: "Тарифы и цены",
  description:
    "Start 14 900 ₸/мес, Pro 24 900 ₸/мес, Network 49 900 ₸/мес. Внедрение 10 000 ₸, 14 дней бесплатно, −15% при оплате за год. 0% комиссии с заказов.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-cream pt-12 pb-2 sm:pt-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <h1 className="heading-hero max-w-[16ch] text-ink">
              Цены без процента с заказов
            </h1>
            <p className="mt-5 max-w-[54ch] text-[18px] leading-[1.55] text-ink-muted">
              Фиксированная подписка, 14 дней бесплатно без карты и звонков.
              Внедрение под ключ — 10&nbsp;000&nbsp;₸, годовая оплата −15%.
            </p>
          </div>
        </section>
        <PricingSection />
        <ComparisonSection />
        <FaqSection />
        <CtaFormSection source="pricing" />
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  );
}
