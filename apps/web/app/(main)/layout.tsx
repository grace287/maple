"use client";

import { Sidebar } from "@/components/layout/SidebarNew";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#FFFBF8]">
      {/* 좌측 사이드바 - 고정 너비 */}
      <Sidebar />
      
      {/* 메인 콘텐츠 영역 */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
