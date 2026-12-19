import type { Metadata } from "next";
import { CASE_CATALOG, CASE_TENANT } from "@/lib/static-demo-store";
import { StaticStorefront } from "@/components/StaticStorefront";

export const metadata: Metadata = {
  title: "Бургер на Районе — онлайн-меню",
  description: "Живая витрина кейса «Бургер на Районе»: бургеры, комбо, закуски и заказ в WhatsApp.",
  alternates: { canonical: "/s/burger-na-raione/" },
};

export default function BurgerStorefrontPage() {
  return (
    <StaticStorefront
      mode="storefront"
      tenant={CASE_TENANT}
      categories={CASE_CATALOG.categories}
      items={CASE_CATALOG.items}
    />
  );
}
