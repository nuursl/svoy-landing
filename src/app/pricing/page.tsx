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
    "Start 14 900 ₸/мес, Pro 24 900 ₸/мес, Network 49 900 ₸/мес. Внедрение под ключ 10 000 ₸, годовая оплата −15%. 0% комиссии с заказов.",
  alternates: { canonical: "/pricing/" },
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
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
