'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui';

interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  color: string;
  isAllDay?: boolean;
}

interface MonthlyCalendarProps {
  events?: CalendarEvent[];
  onDateClick?: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
}

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
const MONTHS = [
  '1월', '2월', '3월', '4월', '5월', '6월',
  '7월', '8월', '9월', '10월', '11월', '12월'
];

export function MonthlyCalendar({
  events = [],
  onDateClick,
  onEventClick,
}: MonthlyCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const { year, month, days, firstDayIndex } = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const firstDayIndex = firstDay.getDay();

    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return { year, month, days, firstDayIndex };
  }, [currentDate]);

  const goToToday = () => setCurrentDate(new Date());
  const goToPrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const goToNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getEventsForDate = (day: number) => {
    return events.filter((event) => {
      const eventDate = new Date(event.date);
      return (
        eventDate.getFullYear() === year &&
        eventDate.getMonth() === month &&
        eventDate.getDate() === day
      );
    });
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      today.getFullYear() === year &&
      today.getMonth() === month &&
      today.getDate() === day
    );
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={goToToday}>
            오늘
          </Button>
          <div className="flex items-center gap-1">
            <button
              onClick={goToPrevMonth}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ChevronLeftIcon />
            </button>
            <button
              onClick={goToNextMonth}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
        <h2 className="text-lg font-semibold">
          {year}년 {MONTHS[month]}
        </h2>
        <div className="w-24" /> {/* Spacer for centering */}
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {/* Days Header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map((day, index) => (
            <div
              key={day}
              className={`
                text-center text-sm font-medium py-2
                ${index === 0 ? 'text-red-500' : index === 6 ? 'text-blue-500' : 'text-gray-500'}
              `}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for days before month starts */}
          {Array.from({ length: firstDayIndex }).map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square" />
          ))}

          {/* Days of month */}
          {days.map((day) => {
            const dayEvents = getEventsForDate(day);
            const dayOfWeek = (firstDayIndex + day - 1) % 7;

            return (
              <button
                key={day}
                onClick={() => onDateClick?.(new Date(year, month, day))}
                className={`
                  aspect-square p-1 rounded-lg transition-colors
                  hover:bg-gray-100 dark:hover:bg-gray-800
                  focus:outline-none focus:ring-2 focus:ring-[#E85D4C] focus:ring-inset
                `}
              >
                <div className="h-full flex flex-col">
                  <span
                    className={`
                      text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full mx-auto
                      ${isToday(day) ? 'bg-[#E85D4C] text-white' : ''}
                      ${!isToday(day) && dayOfWeek === 0 ? 'text-red-500' : ''}
                      ${!isToday(day) && dayOfWeek === 6 ? 'text-blue-500' : ''}
                    `}
                  >
                    {day}
                  </span>
                  
                  {/* Event Dots */}
                  <div className="flex-1 flex flex-wrap gap-0.5 justify-center items-start mt-1">
                    {dayEvents.slice(0, 3).map((event) => (
                      <span
                        key={event.id}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: event.color }}
                        title={event.title}
                      />
                    ))}
                    {dayEvents.length > 3 && (
                      <span className="text-[10px] text-gray-400">
                        +{dayEvents.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ChevronLeftIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}
