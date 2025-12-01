"use client";

import { Clock, MapPin, Calendar, Sparkles } from "lucide-react";
import dayjs from "dayjs";
import { cn } from "@/lib/utils";
import { hexToRgba } from "@/styles/maple-theme";

type EventType = "NORMAL" | "DDAY" | "COMEBACK" | "BIRTHDAY" | "CONCERT" | "FANSIGN";

interface EventCardNewProps {
  id: string;
  title: string;
  date: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  color: string;
  calendarName?: string;
  type?: EventType;
  onClick?: () => void;
}

export function EventCardNew({
  title,
  date,
  startTime,
  endTime,
  location,
  color,
  calendarName,
  type = "NORMAL",
  onClick,
}: EventCardNewProps) {
  const formattedDate = dayjs(date).format("M월 D일 (ddd)");
  const daysUntil = dayjs(date).diff(dayjs().startOf("day"), "day");
  
  const isSpecial = ["DDAY", "COMEBACK", "CONCERT"].includes(type);

  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-xl border p-4 transition-all cursor-pointer group relative overflow-hidden",
        isSpecial
          ? "bg-gradient-to-br from-white to-[#FFF5F7] border-pink-200 hover:shadow-lg hover:shadow-pink-100/50"
          : "bg-white border-neutral-200 hover:shadow-md"
      )}
    >
      {/* Special badge */}
      {isSpecial && (
        <div className="absolute top-0 right-0 px-2 py-1 bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white text-[10px] font-bold rounded-bl-lg flex items-center gap-1">
          <Sparkles className="h-3 w-3" />
          {type === "DDAY" ? "D-DAY" : type === "COMEBACK" ? "COMEBACK" : "CONCERT"}
        </div>
      )}

      <div className="flex gap-3">
        {/* Color bar */}
        <div
          className={cn(
            "w-1.5 rounded-full shrink-0 transition-all",
            isSpecial && "w-2"
          )}
          style={{ 
            background: isSpecial 
              ? `linear-gradient(180deg, ${color}, #A78BFA)` 
              : color 
          }}
        />

        <div className="flex-1 min-w-0">
          {/* Calendar name badge */}
          {calendarName && (
            <div
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold mb-2"
              style={{
                backgroundColor: hexToRgba(color, 0.15),
                color: color,
              }}
            >
              <Calendar className="h-3 w-3" />
              {calendarName}
            </div>
          )}

          {/* Title */}
          <h3 className={cn(
            "font-bold text-neutral-900 transition-colors truncate",
            isSpecial 
              ? "group-hover:text-[#FF6B8A]" 
              : "group-hover:text-[#A78BFA]"
          )}>
            {title}
          </h3>

          {/* Date & Time */}
          <div className="flex items-center gap-1.5 text-sm text-neutral-600 mt-1.5">
            <Clock className="h-4 w-4 shrink-0 text-neutral-400" />
            <span className="font-medium">
              {formattedDate}
              {startTime && ` ${startTime}`}
              {endTime && ` - ${endTime}`}
            </span>
            
            {/* D-Day badge */}
            {daysUntil >= 0 && daysUntil <= 7 && (
              <span className={cn(
                "ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold",
                daysUntil === 0 
                  ? "bg-gradient-to-r from-[#FF8FAB] to-[#A78BFA] text-white" 
                  : "bg-neutral-100 text-neutral-600"
              )}>
                {daysUntil === 0 ? "D-DAY" : `D-${daysUntil}`}
              </span>
            )}
          </div>

          {/* Location */}
          {location && (
            <div className="flex items-center gap-1.5 text-sm text-neutral-500 mt-1">
              <MapPin className="h-4 w-4 shrink-0 text-neutral-400" />
              <span className="truncate">{location}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
