import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";

import Footer from "@/components/Footer";
import FloatingQuickMenu from "@/components/FloatingQuickMenu";
import CanvasBackgroundProvider from "@/components/CanvasBackgroundProvider";
import CanvasModeSwitcher from "@/components/CanvasModeSwitcher";
import "./globals.css";

const notoSans = Noto_Sans_KR({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSerif = Noto_Serif_KR({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "매교동성당 전례부 | 성가대 · 찬양단 · 복사단",
  description:
    "매교동성당 전례부(성가대·찬양단·복사단) 소개 홈페이지 — 모두가 주인공인 교회, 젊은이와 함께하는 교회.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body>
        <CanvasBackgroundProvider>
          {children}
          <Footer />
          <FloatingQuickMenu />
          <CanvasModeSwitcher />
        </CanvasBackgroundProvider>
      </body>
    </html>
  );
}
