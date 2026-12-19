import type { Metadata, Viewport } from "next";
import { Unbounded, Onest } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";

const unbounded = Unbounded({
  subsets: ["cyrillic", "latin"],
  weight: ["700", "800", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const onest = Onest({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: "СВОЙ — свой канал заказов для фастфуда",
  description:
    "Сайт-меню, приём заказов в WhatsApp и Telegram, админка и база гостей для донерных, бургерных и кофеен в Казахстане. 0% комиссии, запуск за 48 часов.",
  openGraph: {
    title: "СВОЙ — свой канал заказов для фастфуда",
    description:
      "Ваши заказы. Ваши гости. Ваша прибыль. Принимайте заказы напрямую без комиссии агрегаторов. Запуск под ключ за 48 часов.",
    type: "website",
    locale: "ru_KZ",
    siteName: "СВОЙ",
  },
  twitter: {
    card: "summary_large_image",
    title: "СВОЙ — свой канал заказов для фастфуда",
    description:
      "Сайт-меню, WhatsApp и админка без комиссии 25–35%. Фиксированная подписка от 14 900 ₸/мес.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F2E8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${unbounded.variable} ${onest.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-ink antialiased selection:bg-mustard selection:text-ink">
        <div className="paper-noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
