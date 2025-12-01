"use client";

import { Bell, Menu, Plus, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/shadcn";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/shadcn";
import dayjs from "dayjs";
import Link from "next/link";

interface HeaderProps {
  viewingMonth?: string;
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
  onToday?: () => void;
  onNewEvent?: () => void;
}

export function Header({
  viewingMonth,
  onPrevMonth,
  onNextMonth,
  onToday,
  onNewEvent,
}: HeaderProps) {
  const displayMonth = viewingMonth 
    ? dayjs(viewingMonth + "-01").format("YYYY년 M월")
    : dayjs().format("YYYY년 M월");

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-[#E5DED6] flex items-center justify-between px-4 lg:px-6 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <Button variant="ghost" size="icon" className="lg:hidden rounded-xl hover:bg-[#FEF7F3]">
          <Menu className="h-5 w-5 text-[#6B5C4C]" />
        </Button>

        {/* Logo - visible on mobile */}
        <Link href="/" className="flex items-center gap-2 lg:hidden">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#D97757] to-[#C86347] flex items-center justify-center shadow-md">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
        </Link>

        {/* Month navigation */}
        <div className="hidden sm:flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onPrevMonth}
            className="rounded-xl hover:bg-[#FEF7F3] text-[#6B5C4C]"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold min-w-[140px] text-center text-[#2D1B14] tracking-tight">
            {displayMonth}
          </h1>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onNextMonth}
            className="rounded-xl hover:bg-[#FEF7F3] text-[#6B5C4C]"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onToday} 
            className="ml-2 rounded-xl border-[#E5DED6] text-[#6B5C4C] hover:bg-[#FEF7F3] hover:text-[#D97757] hover:border-[#D97757]/30 font-medium"
          >
            오늘
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* New event button */}
        <Button 
          onClick={onNewEvent} 
          className="gap-2 bg-[#D97757] hover:bg-[#C86347] text-white rounded-xl shadow-md shadow-[#D97757]/20 hover:shadow-lg hover:shadow-[#D97757]/30 transition-all font-medium"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">새 일정</span>
        </Button>

        {/* Notifications */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative rounded-xl hover:bg-[#FEF7F3]"
        >
          <Bell className="h-5 w-5 text-[#6B5C4C]" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#D97757] rounded-full ring-2 ring-white" />
        </Button>

        {/* User avatar */}
        <Link href="/profile">
          <Avatar className="h-9 w-9 cursor-pointer ring-2 ring-[#F5F0EB] hover:ring-[#D97757]/30 transition-all">
            <AvatarImage src="/avatar.png" alt="User" />
            <AvatarFallback className="bg-gradient-to-br from-[#D97757] to-[#8B6914] text-white text-sm font-semibold">
              G
            </AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
