import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "СВОЙ — свой канал заказов для фастфуда",
    template: "%s | СВОЙ",
  },
  description:
    "Сайт-меню, приём заказов в WhatsApp и Telegram, админка и база гостей для донерных, бургерных и кофеен в Казахстане. 0% комиссии, запуск за 48 часов.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "СВОЙ — свой канал заказов для фастфуда",
    description:
      "Ваши заказы. Ваши гости. Ваша прибыль. Принимайте заказы напрямую без комиссии агрегаторов. Запуск под ключ за 48 часов.",
    type: "website",
    locale: "ru_KZ",
    siteName: "СВОЙ",
    url: SITE_CONFIG.siteUrl,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "СВОЙ — свой канал заказов для фастфуда в Казахстане",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "СВОЙ — свой канал заказов для фастфуда",
    description:
      "Сайт-меню, WhatsApp и админка без комиссии 25–35%. Фиксированная подписка от 14 900 ₸/мес.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F2E8",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "СВОЙ",
  url: SITE_CONFIG.siteUrl,
  telephone: "+77785970337",
  sameAs: [SITE_CONFIG.contacts.instagramUrl],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+77785970337",
    contactType: "customer service",
    areaServed: "KZ",
    availableLanguage: ["Russian", "Kazakh"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=Unbounded:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-cream font-sans text-ink antialiased selection:bg-mustard selection:text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <div className="paper-noise" aria-hidden="true" />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
