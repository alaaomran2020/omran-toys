import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "متجر عمران للألعاب | Omran Toys - عالم من الفرح والإبداع للطفل",
  description: "متجر عمران للألعاب يوفر تشكيلة واسعة من الألعاب التعليمية، الدمى، والمجسمات الحركية الآمنة وذات الجودة العالية للأطفال بالمملكة العربية السعودية.",
  keywords: ["متجر ألعاب", "ألعاب أطفال", "عمران للألعاب", "Omran Toys", "ألعاب تعليمية", "ألعاب خشبية", "دمى أطفال", "سكوتر أطفال"],
  authors: [{ name: "متجر عمران للألعاب" }],
  openGraph: {
    title: "متجر عمران للألعاب | Omran Toys - عالم من الفرح والإبداع للطفل",
    description: "اكتشف تشكيلة ألعاب الأطفال الرائعة والآمنة من متجر عمران للألعاب. شحن سريع ومميز ودعم فني على مدار الساعة.",
    url: "https://omran-toys.example.com",
    siteName: "متجر عمران للألعاب",
    locale: "ar_SA",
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
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#F9FAFB] text-gray-900 selection:bg-amber-200 selection:text-amber-900">
        {children}
      </body>
    </html>
  );
}
