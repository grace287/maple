import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maple - 캘린더 구독 플랫폼",
  description: "아이돌 스케줄, 공개 캘린더 구독, 개인 캘린더 관리를 한 곳에서",
  keywords: ["캘린더", "아이돌", "스케줄", "구독", "일정관리"],
  authors: [{ name: "Maple Team" }],
  openGraph: {
    title: "Maple - 캘린더 구독 플랫폼",
    description: "아이돌 스케줄, 공개 캘린더 구독, 개인 캘린더 관리를 한 곳에서",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
