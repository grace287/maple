"use client";

import { useState, useMemo } from "react";
import dayjs from "dayjs";
import { MapleCalendar } from "@/components/calendar/MapleCalendar";
import { ScrollArea } from "@/components/ui/shadcn";
import { useCalendarEvents } from "@/components/calendar/useCalendarEvents";
import { useRouter } from "next/navigation";
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Bell, 
  Star, 
  Sparkles, 
  Calendar,
  Clock,
  MapPin
} from "lucide-react";
import { Button, Avatar, AvatarFallback } from "@/components/ui/shadcn";
import Link from "next/link";

// Mock calendars
const myCalendars = [
  { id: "1", name: "개인 일정", color: "#60A5FA", visible: true },
  { id: "2", name: "업무", color: "#14B8A6", visible: true },
];

const subscribedCalendars = [
  { id: "3", name: "뉴진스", color: "#F472B6", visible: true, verified: true },
  { id: "4", name: "르세라핌", color: "#A78BFA", visible: true, verified: true },
];

export default function DashboardPage() {
  const router = useRouter();
  const [viewingMonth, setViewingMonth] = useState(dayjs().format("YYYY-MM"));
  const [activeCalendarIds, setActiveCalendarIds] = useState<string[]>(
    [...myCalendars, ...subscribedCalendars].filter(c => c.visible).map(c => c.id)
  );

  const { events } = useCalendarEvents();

  const toggleCalendar = (calendarId: string) => {
    setActiveCalendarIds(prev =>
      prev.includes(calendarId)
        ? prev.filter(id => id !== calendarId)
        : [...prev, calendarId]
    );
  };

  const allCalendars = useMemo(() => 
    [...myCalendars, ...subscribedCalendars],
    []
  );

  // 다가오는 일정
  const upcomingEvents = useMemo(() => {
    const now = dayjs();
    return events
      .filter(e => dayjs(e.start).isAfter(now.subtract(1, "day")))
      .filter(e => activeCalendarIds.includes(e.calendarId))
      .sort((a, b) => dayjs(a.start).diff(dayjs(b.start)))
      .slice(0, 5)
      .map(e => ({
        id: e.id,
        title: e.title,
        date: e.start.split("T")[0],
        startTime: e.start.includes("T") ? e.start.split("T")[1]?.substring(0, 5) : undefined,
        endTime: e.end.includes("T") ? e.end.split("T")[1]?.substring(0, 5) : undefined,
        location: e.location,
        color: e.color || "#D97757",
        calendarName: e.calendarName,
        dDay: dayjs(e.start.split("T")[0]).diff(dayjs().startOf("day"), "day"),
      }));
  }, [events, activeCalendarIds]);

  const dDayEvent = upcomingEvents[0];
  const dDays = dDayEvent?.dDay ?? null;

  const handlePrevMonth = () => {
    setViewingMonth(dayjs(viewingMonth + "-01").subtract(1, "month").format("YYYY-MM"));
  };

  const handleNextMonth = () => {
    setViewingMonth(dayjs(viewingMonth + "-01").add(1, "month").format("YYYY-MM"));
  };

  return (
    <div className="flex flex-col h-full">
      {/* ============================================ */}
      {/* 헤더 - 깔끔하고 넉넉한 간격 */}
      {/* ============================================ */}
      <header className="h-[72px] bg-white border-b border-[#E5DED6] flex items-center justify-between px-8 shrink-0">
        {/* 왼쪽: 월 네비게이션 */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2 bg-[#F5F0EB] rounded-2xl p-1.5">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handlePrevMonth} 
              className="h-10 w-10 rounded-xl hover:bg-white text-[#6B5C4C]"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <h1 className="font-bold text-lg text-[#2D1B14] min-w-[140px] text-center px-3">
              {dayjs(viewingMonth + "-01").format("YYYY년 M월")}
            </h1>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleNextMonth} 
              className="h-10 w-10 rounded-xl hover:bg-white text-[#6B5C4C]"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
          
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setViewingMonth(dayjs().format("YYYY-MM"))}
            className="rounded-xl border-[#D97757]/30 text-[#D97757] hover:bg-[#D97757]/5 hover:border-[#D97757] font-semibold h-10 px-5"
          >
            오늘
          </Button>
        </div>

        {/* 오른쪽: 액션 버튼들 */}
        <div className="flex items-center gap-4">
          <Button 
            className="gap-2.5 bg-[#D97757] hover:bg-[#C86347] text-white rounded-xl shadow-lg shadow-[#D97757]/25 font-semibold h-11 px-6"
          >
            <Plus className="h-5 w-5" />
            새 일정
          </Button>
          
          <Button variant="ghost" size="icon" className="relative h-11 w-11 rounded-xl hover:bg-[#FEF7F3]">
            <Bell className="h-5 w-5 text-[#6B5C4C]" />
            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-[#D97757] rounded-full ring-2 ring-white" />
          </Button>
          
          <Link href="/profile">
            <Avatar className="h-11 w-11 cursor-pointer ring-2 ring-[#F5F0EB] hover:ring-[#D97757]/40 transition-all">
              <AvatarFallback className="bg-gradient-to-br from-[#D97757] to-[#8B6914] text-white font-bold text-base">
                G
              </AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </header>

      {/* ============================================ */}
      {/* 메인 콘텐츠 - 캘린더 + 우측 패널 */}
      {/* ============================================ */}
      <main className="flex-1 flex overflow-hidden">
        {/* 캘린더 영역 - 넉넉한 패딩 */}
        <div className="flex-1 p-8 overflow-auto">
          <div className="bg-white rounded-3xl border border-[#E5DED6] shadow-sm p-6 h-full min-h-[600px]">
            <MapleCalendar 
              activeCalendarIds={activeCalendarIds}
              calendars={allCalendars}
            />
          </div>
        </div>

        {/* ============================================ */}
        {/* 우측 패널 - 넓고 여유있는 디자인 */}
        {/* ============================================ */}
        <aside className="w-[360px] bg-white border-l border-[#E5DED6] hidden xl:flex flex-col shrink-0">
          <ScrollArea className="flex-1">
            <div className="p-8 space-y-10">
              
              {/* D-Day 위젯 */}
              {dDayEvent && dDays !== null && (
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#D97757] to-[#C86347] p-7 text-white shadow-xl shadow-[#D97757]/30">
                  {/* 배경 장식 */}
                  <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-black/10 rounded-full blur-xl" />
                  
                  <div className="relative">
                    <p className="text-sm font-medium opacity-90 flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      다음 일정까지
                    </p>
                    <p className="text-5xl font-black mt-3 tracking-tight">
                      {dDays === 0 ? "D-Day" : `D-${dDays}`}
                    </p>
                    <div className="mt-5 pt-5 border-t border-white/20">
                      <p className="font-semibold text-base truncate">{dDayEvent.title}</p>
                      <p className="text-sm opacity-80 mt-1.5">
                        {dayjs(dDayEvent.date).format("M월 D일 (ddd)")}
                        {dDayEvent.startTime && ` ${dDayEvent.startTime}`}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 캘린더 필터 */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-[#2D1B14] text-lg flex items-center gap-2.5">
                    <Calendar className="h-5 w-5 text-[#D97757]" />
                    캘린더
                  </h3>
                  <Button variant="ghost" size="sm" className="h-9 w-9 rounded-xl hover:bg-[#FEF7F3] text-[#8B7355] p-0">
                    <Plus className="h-5 w-5" />
                  </Button>
                </div>
                
                {/* 내 캘린더 */}
                <div className="mb-6">
                  <p className="text-xs font-bold text-[#8B7355] uppercase tracking-wider mb-4 px-1">
                    내 캘린더
                  </p>
                  <div className="space-y-2.5">
                    {myCalendars.map((cal) => (
                      <button
                        key={cal.id}
                        onClick={() => toggleCalendar(cal.id)}
                        className={`flex items-center gap-4 w-full px-5 py-4 rounded-2xl transition-all ${
                          activeCalendarIds.includes(cal.id)
                            ? "bg-[#FEF7F3] border border-[#E5DED6]"
                            : "hover:bg-[#F5F0EB] opacity-60"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full shrink-0 transition-all ${
                            activeCalendarIds.includes(cal.id) ? "ring-2 ring-offset-2" : ""
                          }`}
                          style={{ 
                            backgroundColor: cal.color,
                            // @ts-expect-error CSS custom property
                            "--tw-ring-color": cal.color 
                          }}
                        />
                        <span className="font-medium text-[#2D1B14] text-[15px]">{cal.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 구독 캘린더 */}
                <div>
                  <p className="text-xs font-bold text-[#8B7355] uppercase tracking-wider mb-4 px-1">
                    구독 캘린더
                  </p>
                  <div className="space-y-2.5">
                    {subscribedCalendars.map((cal) => (
                      <button
                        key={cal.id}
                        onClick={() => toggleCalendar(cal.id)}
                        className={`flex items-center gap-4 w-full px-5 py-4 rounded-2xl transition-all ${
                          activeCalendarIds.includes(cal.id)
                            ? "bg-[#FEF7F3] border border-[#E5DED6]"
                            : "hover:bg-[#F5F0EB] opacity-60"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full shrink-0 transition-all ${
                            activeCalendarIds.includes(cal.id) ? "ring-2 ring-offset-2" : ""
                          }`}
                          style={{ 
                            backgroundColor: cal.color,
                            // @ts-expect-error CSS custom property
                            "--tw-ring-color": cal.color 
                          }}
                        />
                        <span className="font-medium text-[#2D1B14] text-[15px] flex-1 text-left">{cal.name}</span>
                        {cal.verified && (
                          <Star className="h-4 w-4 text-[#8B6914] fill-[#8B6914]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <Link
                  href="/search"
                  className="flex items-center justify-center gap-2.5 w-full px-5 py-4 mt-5 text-[15px] text-[#D97757] hover:text-[#C86347] font-semibold rounded-2xl bg-[#FEF7F3] hover:bg-[#D97757]/10 transition-all"
                >
                  <Sparkles className="h-5 w-5" />
                  더 많은 캘린더 찾기
                </Link>
              </div>

              {/* 다가오는 일정 */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-[#2D1B14] text-lg flex items-center gap-2.5">
                    <Clock className="h-5 w-5 text-[#D97757]" />
                    다가오는 일정
                  </h3>
                  <Button variant="ghost" size="sm" className="text-sm text-[#8B7355] hover:text-[#D97757] font-medium px-3">
                    전체보기
                  </Button>
                </div>

                {upcomingEvents.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div
                        key={event.id}
                        onClick={() => router.push(`/event/${event.id}`)}
                        className="p-5 rounded-2xl bg-[#FFFBF8] border border-[#E5DED6] hover:border-[#D97757]/30 hover:shadow-lg transition-all cursor-pointer group"
                      >
                        <div className="flex items-start gap-4">
                          {/* 색상 인디케이터 */}
                          <div 
                            className="w-1.5 h-full min-h-[60px] rounded-full shrink-0"
                            style={{ backgroundColor: event.color }}
                          />
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2.5 mb-2">
                              <span 
                                className="text-xs font-bold px-2.5 py-1 rounded-full"
                                style={{ 
                                  backgroundColor: `${event.color}15`,
                                  color: event.color 
                                }}
                              >
                                {event.dDay === 0 ? "오늘" : event.dDay === 1 ? "내일" : `D-${event.dDay}`}
                              </span>
                              <span className="text-xs text-[#8B7355]">{event.calendarName}</span>
                            </div>
                            
                            <h4 className="font-semibold text-[#2D1B14] text-[15px] truncate group-hover:text-[#D97757] transition-colors">
                              {event.title}
                            </h4>
                            
                            <div className="flex items-center gap-4 mt-3 text-sm text-[#8B7355]">
                              <span className="flex items-center gap-1.5">
                                <Calendar className="h-4 w-4" />
                                {dayjs(event.date).format("M/D (ddd)")}
                              </span>
                              {event.startTime && (
                                <span className="flex items-center gap-1.5">
                                  <Clock className="h-4 w-4" />
                                  {event.startTime}
                                </span>
                              )}
                            </div>
                            
                            {event.location && (
                              <p className="flex items-center gap-1.5 text-sm text-[#8B7355] mt-2">
                                <MapPin className="h-4 w-4" />
                                {event.location}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-14 bg-[#F5F0EB] rounded-2xl">
                    <Calendar className="h-14 w-14 mx-auto text-[#C4B8AC] mb-4" />
                    <p className="text-[15px] text-[#8B7355] font-medium">
                      예정된 일정이 없습니다
                    </p>
                    <p className="text-sm text-[#8B7355] mt-1.5">
                      새 일정을 추가해보세요
                    </p>
                  </div>
                )}
              </div>

            </div>
          </ScrollArea>
        </aside>
      </main>
    </div>
  );
}
