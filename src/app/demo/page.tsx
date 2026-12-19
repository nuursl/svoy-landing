import type { Metadata } from "next";
import { DEMO_CATALOG, DEMO_TENANT } from "@/lib/static-demo-store";
import { StaticStorefront } from "@/components/StaticStorefront";

export const metadata: Metadata = {
  title: "Живое демо — Гриль & Донер",
  description:
    "Попробуйте меню с модификаторами, корзину, оформление заказа и демо-кабинет владельца прямо на сайте.",
  alternates: { canonical: "/demo/" },
};

export default function DemoPage() {
  return (
    <StaticStorefront
      mode="demo"
      tenant={DEMO_TENANT}
      categories={DEMO_CATALOG.categories}
      items={DEMO_CATALOG.items}
    />
  );
}
