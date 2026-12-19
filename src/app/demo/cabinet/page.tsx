import type { Metadata } from "next";
import { DemoCabinetClient } from "@/components/DemoCabinetClient";

export const metadata: Metadata = {
  title: "Демо-кабинет владельца",
  description: "Посмотрите, как владелец заведения управляет входящими заказами в сервисе СВОЙ.",
};

export default function DemoCabinetPage() {
  return <DemoCabinetClient />;
}
