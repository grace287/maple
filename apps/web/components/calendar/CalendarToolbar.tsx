"use client";

import { ChevronLeft, ChevronRight, Calendar, Clock, Sun } from "lucide-react";
import { Button } from "@/components/ui/Button";
import dayjs from "dayjs";
import "dayjs/locale/ko";

dayjs.locale("ko");

export type CalendarViewType = "dayGridMonth" | "timeGridWeek" | "timeGridDay";

interface CalendarToolbarProps {
  view: CalendarViewType;
  currentDate: Date;
  onViewChange: (view: CalendarViewType) => void;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export function CalendarToolbar({
  view,
  currentDate,
  onViewChange,
  onPrev,
  onNext,
  onToday,
}: CalendarToolbarProps) {
  const formatTitle = () => {
    const d = dayjs(currentDate);
    switch (view) {
      case "dayGridMonth":
        return d.format("YYYY년 M월");
      case "timeGridWeek":
        const weekStart = d.startOf("week");
        const weekEnd = d.endOf("week");
        return `${weekStart.format("M월 D일")} - ${weekEnd.format("M월 D일")}`;
      case "timeGridDay":
        return d.format("YYYY년 M월 D일 (ddd)");
      default:
        return d.format("YYYY년 M월");
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-neutral-200">
      {/* Left: Navigation */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onToday}
          className="font-medium"
        >
          오늘
        </Button>
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={onPrev}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onNext}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <h2 className="text-lg font-semibold text-neutral-900 min-w-[180px]">
          {formatTitle()}
        </h2>
      </div>

      {/* Right: View Buttons */}
      <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-lg">
        <button
          onClick={() => onViewChange("dayGridMonth")}
          className={`
            flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors
            ${view === "dayGridMonth"
              ? "bg-white text-neutral-900 shadow-sm"
              : "text-neutral-600 hover:text-neutral-900"
            }
          `}
        >
          <Calendar className="h-4 w-4" />
          월
        </button>
        <button
          onClick={() => onViewChange("timeGridWeek")}
          className={`
            flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors
            ${view === "timeGridWeek"
              ? "bg-white text-neutral-900 shadow-sm"
              : "text-neutral-600 hover:text-neutral-900"
            }
          `}
        >
          <Clock className="h-4 w-4" />
          주
        </button>
        <button
          onClick={() => onViewChange("timeGridDay")}
          className={`
            flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors
            ${view === "timeGridDay"
              ? "bg-white text-neutral-900 shadow-sm"
              : "text-neutral-600 hover:text-neutral-900"
            }
          `}
        >
          <Sun className="h-4 w-4" />
          일
        </button>
      </div>
    </div>
  );
}
