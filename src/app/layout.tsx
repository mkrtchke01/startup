import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metall-start.ru"),
  title: "Металлоконструкции под ключ в Санкт-Петербурге | Металл Старт",
  description:
    "Изготовление и монтаж заборов, навесов, лестниц, дровников и металлоконструкций под ключ в Санкт-Петербурге и Ленинградской области.",
  keywords: [
    "металлоконструкции спб",
    "заборы под ключ",
    "навесы спб",
    "сварочные работы",
    "лестницы из металла",
    "монтаж металлоконструкций",
  ],
  openGraph: {
    title: "Металлоконструкции под ключ в Санкт-Петербурге",
    description:
      "Консультация, изготовление и монтаж заборов, навесов, лестниц и хоззон. Работаем по СПб и Ленобласти.",
    images: ["/metal-hero.png"],
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
