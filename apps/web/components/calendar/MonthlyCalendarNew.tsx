"use client";

import { useState, useMemo } from "react";
import dayjs from "dayjs";
import { cn } from "@/lib/utils";

interface Event {
  id: string;
  title: string;
  date: string;
  color: string;
  calendarName?: string;
}

interface MonthlyCalendarProps {
  events?: Event[];
  viewingMonth?: string;
  selectedDate?: string | null;
  onDateSelect?: (date: string) => void;
  onEventClick?: (event: Event) => void;
}

export function MonthlyCalendarNew({
  events = [],
  viewingMonth,
  selectedDate,
  onDateSelect,
  onEventClick,
}: MonthlyCalendarProps) {
  const current = viewingMonth ? dayjs(viewingMonth + "-01") : dayjs();
  const today = dayjs().format("YYYY-MM-DD");

  const calendarDays = useMemo(() => {
    const startOfMonth = current.startOf("month");
    const endOfMonth = current.endOf("month");
    const startDate = startOfMonth.startOf("week");
    const endDate = endOfMonth.endOf("week");

    const days: dayjs.Dayjs[] = [];
    let day = startDate;

    while (day.isBefore(endDate) || day.isSame(endDate, "day")) {
      days.push(day);
      day = day.add(1, "day");
    }

    return days;
  }, [current]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, Event[]> = {};
    events.forEach((event) => {
      const dateKey = event.date;
      if (!map[dateKey]) map[dateKey] = [];
      map[dateKey].push(event);
    });
    return map;
  }, [events]);

  const weekDays = ["일", "월", "화", "수", "목", "금", "토"];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
      {/* Week header */}
      <div className="grid grid-cols-7 bg-neutral-50 border-b border-neutral-200">
        {weekDays.map((day, i) => (
          <div
            key={day}
            className={cn(
              "py-3 text-center text-sm font-medium",
              i === 0 && "text-red-500",
              i === 6 && "text-blue-500"
            )}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {calendarDays.map((day, index) => {
          const dateStr = day.format("YYYY-MM-DD");
          const isCurrentMonth = day.month() === current.month();
          const isToday = dateStr === today;
          const isSelected = dateStr === selectedDate;
          const dayEvents = eventsByDate[dateStr] || [];
          const dayOfWeek = day.day();

          return (
            <button
              key={dateStr}
              onClick={() => onDateSelect?.(dateStr)}
              className={cn(
                "min-h-[100px] p-2 border-b border-r border-neutral-100 text-left transition-colors hover:bg-neutral-50",
                !isCurrentMonth && "bg-neutral-50/50",
                isSelected && "bg-[#E85D4C]/5 ring-2 ring-[#E85D4C] ring-inset"
              )}
            >
              <div
                className={cn(
                  "w-7 h-7 flex items-center justify-center rounded-full text-sm mb-1",
                  isToday && "bg-[#E85D4C] text-white font-semibold",
                  !isToday && !isCurrentMonth && "text-neutral-400",
                  !isToday && isCurrentMonth && dayOfWeek === 0 && "text-red-500",
                  !isToday && isCurrentMonth && dayOfWeek === 6 && "text-blue-500"
                )}
              >
                {day.date()}
              </div>

              {/* Events */}
              <div className="space-y-1">
                {dayEvents.slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick?.(event);
                    }}
                    className="text-xs px-2 py-1 rounded truncate cursor-pointer hover:opacity-80 transition-opacity"
                    style={{
                      backgroundColor: event.color + "20",
                      color: event.color,
                      borderLeft: `3px solid ${event.color}`,
                    }}
                  >
                    {event.title}
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-neutral-500 px-2">
                    +{dayEvents.length - 3}개 더보기
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
