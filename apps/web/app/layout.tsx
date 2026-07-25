import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "عمران للألعاب | شركة عمران التجارية",
  description: "شركة عمران التجارية - متخصصون في استيراد وتوزيع ألعاب الأطفال والألعاب التعليمية في طنطا، التوصيل داخل مصر فقط.",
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
      className={`${cairo.variable} h-full antialiased`}
    >
      <body className={`${cairo.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
