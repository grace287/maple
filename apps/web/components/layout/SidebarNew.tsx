"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Calendar, 
  Search, 
  User, 
  Settings, 
  Plus,
  Home,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Heart,
  Bell,
  Star
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/shadcn";
import { ScrollArea } from "@/components/ui/shadcn";
import { useState } from "react";

// Maple Design System Colors
const CALENDAR_COLORS = {
  coral: "#D97757",
  gold: "#8B6914",
  purple: "#A78BFA",
  pink: "#F472B6",
  blue: "#60A5FA",
  teal: "#14B8A6",
  green: "#34D399",
  orange: "#F59E0B",
};

// Mock data - Maple 테마 컬러 적용
const myCalendars = [
  { id: "1", name: "개인 일정", color: CALENDAR_COLORS.blue },
  { id: "2", name: "업무", color: CALENDAR_COLORS.teal },
];

const subscribedCalendars = [
  { id: "3", name: "뉴진스", color: CALENDAR_COLORS.pink, verified: true },
  { id: "4", name: "르세라핌", color: CALENDAR_COLORS.purple, verified: true },
  { id: "5", name: "BTS", color: CALENDAR_COLORS.gold, verified: true },
  { id: "6", name: "aespa", color: CALENDAR_COLORS.coral, verified: true },
];

const navigation = [
  { name: "홈", href: "/dashboard", icon: Home },
  { name: "검색", href: "/search", icon: Search },
  { name: "프로필", href: "/profile", icon: User },
  { name: "알림설정", href: "/settings/notifications", icon: Bell },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [activeCalendars, setActiveCalendars] = useState<string[]>(
    [...myCalendars, ...subscribedCalendars].map(c => c.id)
  );

  const toggleCalendar = (id: string) => {
    setActiveCalendars(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <aside
      className={cn(
        "bg-white border-r border-[#E5DED6] h-screen flex flex-col transition-all duration-300 shrink-0",
        collapsed ? "w-20" : "w-72"
      )}
    >
      {/* Logo */}
      <div className="h-[72px] flex items-center justify-between px-5 border-b border-[#E5DED6]">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#D97757] to-[#C86347] flex items-center justify-center shadow-lg shadow-[#D97757]/25 group-hover:shadow-[#D97757]/40 transition-all">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl text-[#2D1B14] tracking-tight">
              Maple
            </span>
          </Link>
        )}
        {collapsed && (
          <Link href="/dashboard" className="mx-auto group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#D97757] to-[#C86347] flex items-center justify-center shadow-lg shadow-[#D97757]/25 group-hover:shadow-[#D97757]/40 transition-all">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
          </Link>
        )}
        {!collapsed && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-xl hover:bg-[#FEF7F3] text-[#8B7355] h-10 w-10"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        )}
      </div>

      {collapsed && (
        <div className="py-4 flex justify-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(false)}
            className="rounded-xl hover:bg-[#FEF7F3] text-[#8B7355] h-10 w-10"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      )}

      <ScrollArea className="flex-1">
        <div className={cn("space-y-8", collapsed ? "p-3" : "p-6")}>
          {/* Navigation */}
          <nav className="space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href || 
                (item.href === "/dashboard" && pathname === "/");
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  title={collapsed ? item.name : undefined}
                  className={cn(
                    "flex items-center rounded-2xl font-medium transition-all",
                    collapsed ? "justify-center p-3" : "gap-4 px-4 py-3.5",
                    isActive
                      ? "bg-[#D97757]/10 text-[#D97757] shadow-sm"
                      : "text-[#6B5C4C] hover:bg-[#FEF7F3] hover:text-[#2D1B14]"
                  )}
                >
                  <item.icon className={cn(
                    "h-5 w-5 shrink-0 transition-colors",
                    isActive && "text-[#D97757]"
                  )} />
                  {!collapsed && <span className="text-[15px]">{item.name}</span>}
                </Link>
              );
            })}
          </nav>

          {!collapsed && (
            <>
              {/* My Calendars */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-bold text-[#8B7355] uppercase tracking-wider flex items-center gap-2 px-1">
                    <Calendar className="h-4 w-4" />
                    내 캘린더
                  </h3>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl hover:bg-[#FEF7F3] text-[#8B7355]">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-1.5">
                  {myCalendars.map((cal) => (
                    <button
                      key={cal.id}
                      onClick={() => toggleCalendar(cal.id)}
                      className={cn(
                        "flex items-center gap-4 w-full px-4 py-3 rounded-2xl text-[15px] transition-all",
                        activeCalendars.includes(cal.id)
                          ? "bg-[#FEF7F3] border border-[#E5DED6]"
                          : "hover:bg-[#F5F0EB] opacity-60"
                      )}
                    >
                      <div
                        className={cn(
                          "w-4 h-4 rounded-full shrink-0 transition-all",
                          activeCalendars.includes(cal.id) && "ring-2 ring-offset-2"
                        )}
                        style={{ 
                          backgroundColor: cal.color,
                          // @ts-expect-error CSS custom property
                          "--tw-ring-color": cal.color
                        }}
                      />
                      <span className="truncate font-medium text-[#2D1B14]">{cal.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Subscribed Calendars */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-bold text-[#8B7355] uppercase tracking-wider flex items-center gap-2 px-1">
                    <Heart className="h-4 w-4" />
                    구독 캘린더
                  </h3>
                </div>
                <div className="space-y-1.5">
                  {subscribedCalendars.map((cal) => (
                    <button
                      key={cal.id}
                      onClick={() => toggleCalendar(cal.id)}
                      className={cn(
                        "flex items-center gap-4 w-full px-4 py-3 rounded-2xl text-[15px] transition-all group",
                        activeCalendars.includes(cal.id)
                          ? "bg-[#FEF7F3] border border-[#E5DED6]"
                          : "hover:bg-[#F5F0EB] opacity-60"
                      )}
                    >
                      <div
                        className={cn(
                          "w-4 h-4 rounded-full shrink-0 transition-all",
                          activeCalendars.includes(cal.id) && "ring-2 ring-offset-2"
                        )}
                        style={{ 
                          backgroundColor: cal.color,
                          // @ts-expect-error CSS custom property
                          "--tw-ring-color": cal.color
                        }}
                      />
                      <span className="truncate font-medium text-[#2D1B14] flex-1 text-left">{cal.name}</span>
                      {cal.verified && (
                        <Star className="h-4 w-4 text-[#8B6914] fill-[#8B6914]" />
                      )}
                    </button>
                  ))}
                </div>
                <Link
                  href="/search"
                  className="flex items-center justify-center gap-2.5 w-full px-4 py-3.5 text-[15px] text-[#D97757] hover:text-[#C86347] transition-colors mt-4 font-semibold rounded-2xl bg-[#FEF7F3] hover:bg-[#D97757]/10"
                >
                  <Sparkles className="h-5 w-5" />
                  더 많은 캘린더 찾기
                </Link>
              </div>
            </>
          )}
        </div>
      </ScrollArea>

      {/* User section */}
      <div className={cn(
        "border-t border-[#E5DED6]",
        collapsed ? "p-3" : "p-5"
      )}>
        <Link
          href="/profile"
          title={collapsed ? "프로필" : undefined}
          className={cn(
            "flex items-center rounded-2xl hover:bg-[#FEF7F3] transition-all group",
            collapsed ? "justify-center p-3" : "gap-4 px-4 py-3.5"
          )}
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#D97757] to-[#8B6914] flex items-center justify-center text-white text-base font-bold shadow-md shadow-[#D97757]/20 group-hover:shadow-[#D97757]/30 transition-all shrink-0">
            G
          </div>
          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-semibold truncate text-[#2D1B14]">Grace</p>
                <p className="text-sm text-[#8B7355] truncate">구독 {subscribedCalendars.length}개</p>
              </div>
              <Settings className="h-5 w-5 text-[#8B7355] opacity-0 group-hover:opacity-100 transition-opacity" />
            </>
          )}
        </Link>
      </div>
    </aside>
  );
}
