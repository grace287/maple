import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR, Outfit } from "next/font/google";
import "./globals.css";

// 한글 폰트 - Noto Sans KR
const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-korean",
});

// 영문/숫자 폰트 - Outfit (현대적이고 깔끔한 느낌)
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Maple - 덕질 캘린더 플랫폼",
  description: "좋아하는 아이돌, 스포츠, 스트리머의 모든 일정을 한 곳에서. 내 덕질 일정을 Maple에서.",
  keywords: ["캘린더", "아이돌", "스케줄", "구독", "일정관리", "덕질", "팬덤"],
  authors: [{ name: "Maple Team" }],
  openGraph: {
    title: "Maple - 덕질 캘린더 플랫폼",
    description: "좋아하는 아이돌, 스포츠, 스트리머의 모든 일정을 한 곳에서",
    type: "website",
    siteName: "Maple",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maple - 덕질 캘린더 플랫폼",
    description: "좋아하는 아이돌, 스포츠, 스트리머의 모든 일정을 한 곳에서",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D97757",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${outfit.variable} ${notoSansKR.variable} font-sans antialiased bg-[#FFFBF8]`}>
        {children}
      </body>
    </html>
  );
}
