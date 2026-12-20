import { asset } from "@/lib/asset";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { RevealInit, Pager } from "@/components/Chrome";

export const metadata: Metadata = {
  title: { default: "SEOUL · персональный путеводитель", template: "%s · SEOUL" },
  description: "Личный путеводитель по Сеулу: районы, еда, рынки, мои места на карте, маршруты, приложения и разговорник.",
  openGraph: { title: "SEOUL · персональный путеводитель", description: "Город, в который хочется возвращаться.", images: ["/img/hero-sm.webp"], locale: "ru_RU" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#080a09" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <meta name="claude:search" content="Кинематографичный персональный путеводитель по Сеулу на русском: прокрутка открывает ночную неоновую улицу, районы и личные места. Дальше — районы, еда, рынки, карта с экспортом KML, маршруты, приложения, разговорник с озвучкой и чек-лист поездки. Похоже на независимый тревел-журнал." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700;800&display=swap&subset=cyrillic" />
        <link rel="preload" as="image" href={asset("/img/hero-sm.webp")} media="(max-width: 760px)" /><link rel="preload" as="image" href={asset("/img/hero.webp")} media="(min-width: 761px)" /><link rel="icon" href={asset("/icons/favicon.svg")} type="image/svg+xml" />
      </head>
      <body>
        <a href="#main" className="skip">Перейти к содержимому</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <Pager />
        <Footer />
        <RevealInit />
      </body>
    </html>
  );
}
