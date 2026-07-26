import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "مَتجَر عِمْران | عَالَم الأَلعَاب الإِبدَاعِيّة",
  description:
    "متجر عمران لألعاب الأطفال: تشكيلة واسعة من الألعاب التعليمية والإبداعية بجودة عالية وأمان تام، مع توصيل سريع وأسعار مناسبة.",
};

export const viewport: Viewport = {
  themeColor: "#1d4ed8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full antialiased bg-background`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
