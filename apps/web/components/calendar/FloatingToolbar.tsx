"use client";

import { ChevronLeft, ChevronRight, Calendar, Clock, Sun, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import dayjs from "dayjs";
import "dayjs/locale/ko";
import { cn } from "@/lib/utils";

dayjs.locale("ko");

export type CalendarViewType = "dayGridMonth" | "timeGridWeek" | "timeGridDay";

interface FloatingToolbarProps {
  view: CalendarViewType;
  currentDate: Date;
  onViewChange: (view: CalendarViewType) => void;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onNewEvent?: () => void;
}

export function FloatingToolbar({
  view,
  currentDate,
  onViewChange,
  onPrev,
  onNext,
  onToday,
  onNewEvent,
}: FloatingToolbarProps) {
  const formatTitle = () => {
    const d = dayjs(currentDate);
    switch (view) {
      case "dayGridMonth":
        return d.format("YYYY년 M월");
      case "timeGridWeek":
        const weekStart = d.startOf("week");
        const weekEnd = d.endOf("week");
        if (weekStart.month() === weekEnd.month()) {
          return `${weekStart.format("YYYY년 M월 D일")} - ${weekEnd.format("D일")}`;
        }
        return `${weekStart.format("M월 D일")} - ${weekEnd.format("M월 D일")}`;
      case "timeGridDay":
        return d.format("YYYY년 M월 D일 (ddd)");
      default:
        return d.format("YYYY년 M월");
    }
  };

  const isToday = dayjs(currentDate).isSame(dayjs(), "day");

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg shadow-black/5 border border-neutral-200/50">
        {/* Navigation */}
        <button
          onClick={onPrev}
          className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 text-neutral-600" />
        </button>

        {/* Date Title */}
        <button
          onClick={onToday}
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-semibold transition-all min-w-[160px]",
            isToday
              ? "bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white shadow-md shadow-pink-200/50"
              : "text-neutral-800 hover:bg-neutral-100"
          )}
        >
          {formatTitle()}
        </button>

        <button
          onClick={onNext}
          className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
        >
          <ChevronRight className="h-4 w-4 text-neutral-600" />
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-neutral-200 mx-1" />

        {/* View Buttons */}
        <div className="flex items-center gap-1 bg-neutral-100/80 p-1 rounded-full">
          <button
            onClick={() => onViewChange("dayGridMonth")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
              view === "dayGridMonth"
                ? "bg-white text-neutral-900 shadow-sm"
                : "text-neutral-500 hover:text-neutral-700"
            )}
          >
            <Calendar className="h-3.5 w-3.5" />
            월
          </button>
          <button
            onClick={() => onViewChange("timeGridWeek")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
              view === "timeGridWeek"
                ? "bg-white text-neutral-900 shadow-sm"
                : "text-neutral-500 hover:text-neutral-700"
            )}
          >
            <Clock className="h-3.5 w-3.5" />
            주
          </button>
          <button
            onClick={() => onViewChange("timeGridDay")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
              view === "timeGridDay"
                ? "bg-white text-neutral-900 shadow-sm"
                : "text-neutral-500 hover:text-neutral-700"
            )}
          >
            <Sun className="h-3.5 w-3.5" />
            일
          </button>
        </div>

        {/* New Event Button */}
        {onNewEvent && (
          <>
            <div className="w-px h-6 bg-neutral-200 mx-1" />
            <button
              onClick={onNewEvent}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white text-xs font-semibold shadow-md shadow-pink-200/50 hover:shadow-pink-300/60 transition-all"
            >
              <Plus className="h-3.5 w-3.5" />
              새 일정
            </button>
          </>
        )}
      </div>
    </div>
  );
}
