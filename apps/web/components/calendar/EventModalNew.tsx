"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/shadcn";
import { Button, Input } from "@/components/ui/shadcn";
import { Calendar, Clock, MapPin, AlignLeft, Trash2 } from "lucide-react";

interface CalendarOption {
  id: string;
  name: string;
  color: string;
}

interface EventFormData {
  title: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  allDay: boolean;
  location: string;
  description: string;
  calendarId: string;
  color?: string;
}

interface EventModalNewProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: EventFormData) => void;
  onDelete?: () => void;
  calendars?: CalendarOption[];
  initialData?: Partial<EventFormData>;
  mode?: "create" | "edit";
}

const defaultCalendars: CalendarOption[] = [
  { id: "1", name: "개인 일정", color: "#3B82F6" },
  { id: "2", name: "업무", color: "#22C55E" },
];

export function EventModalNew({
  open,
  onOpenChange,
  onSave,
  onDelete,
  calendars = defaultCalendars,
  initialData,
  mode = "create",
}: EventModalNewProps) {
  const today = new Date().toISOString().split("T")[0];
  
  const [formData, setFormData] = useState<EventFormData>({
    title: "",
    startDate: today,
    endDate: today,
    startTime: "09:00",
    endTime: "10:00",
    allDay: false,
    location: "",
    description: "",
    calendarId: calendars[0]?.id || "1",
  });

  // initialData가 변경될 때 폼 데이터 업데이트
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        startDate: initialData.startDate || today,
        endDate: initialData.endDate || initialData.startDate || today,
        startTime: initialData.startTime || "09:00",
        endTime: initialData.endTime || "10:00",
        allDay: initialData.allDay || false,
        location: initialData.location || "",
        description: initialData.description || "",
        calendarId: initialData.calendarId || calendars[0]?.id || "1",
        color: initialData.color,
      });
    } else {
      // 초기화
      setFormData({
        title: "",
        startDate: today,
        endDate: today,
        startTime: "09:00",
        endTime: "10:00",
        allDay: false,
        location: "",
        description: "",
        calendarId: calendars[0]?.id || "1",
      });
    }
  }, [initialData, open, calendars, today]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (field: keyof EventFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  const selectedCalendar = calendars.find(c => c.id === formData.calendarId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {selectedCalendar && (
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: selectedCalendar.color }}
              />
            )}
            {mode === "edit" ? "일정 수정" : "새 일정 만들기"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <Input
              placeholder="일정 제목"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className="text-lg font-medium border-0 border-b rounded-none px-0 focus:ring-0"
              required
            />
          </div>

          {/* Calendar Selection */}
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-neutral-500" />
            <select
              value={formData.calendarId}
              onChange={(e) => handleChange("calendarId", e.target.value)}
              className="flex-1 h-9 rounded-md border border-neutral-300 bg-transparent px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-[#E85D4C]"
            >
              {calendars.map((cal) => (
                <option key={cal.id} value={cal.id}>
                  {cal.name}
                </option>
              ))}
            </select>
          </div>

          {/* All Day Toggle */}
          <div className="flex items-center gap-3">
            <div className="w-5" />
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.allDay}
                onChange={(e) => handleChange("allDay", e.target.checked)}
                className="w-4 h-4 rounded border-neutral-300 text-[#E85D4C] focus:ring-[#E85D4C]"
              />
              <span className="text-sm">종일</span>
            </label>
          </div>

          {/* Start Date/Time */}
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-neutral-500" />
            <Input
              type="date"
              value={formData.startDate}
              onChange={(e) => handleChange("startDate", e.target.value)}
              className="flex-1"
            />
            {!formData.allDay && (
              <Input
                type="time"
                value={formData.startTime}
                onChange={(e) => handleChange("startTime", e.target.value)}
                className="w-28"
              />
            )}
          </div>

          {/* End Date/Time */}
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-neutral-500" />
            <Input
              type="date"
              value={formData.endDate}
              onChange={(e) => handleChange("endDate", e.target.value)}
              className="flex-1"
            />
            {!formData.allDay && (
              <Input
                type="time"
                value={formData.endTime}
                onChange={(e) => handleChange("endTime", e.target.value)}
                className="w-28"
              />
            )}
          </div>

          {/* Location */}
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-neutral-500" />
            <Input
              placeholder="장소 (선택)"
              value={formData.location}
              onChange={(e) => handleChange("location", e.target.value)}
              className="flex-1"
            />
          </div>

          {/* Description */}
          <div className="flex items-start gap-3">
            <AlignLeft className="h-5 w-5 text-neutral-500 mt-2" />
            <textarea
              placeholder="설명 추가 (선택)"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className="flex-1 min-h-[80px] rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#E85D4C]"
            />
          </div>

          <DialogFooter className="flex justify-between">
            <div>
              {mode === "edit" && onDelete && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={onDelete}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  삭제
                </Button>
              )}
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={handleClose}>
                취소
              </Button>
              <Button type="submit" variant="primary">
                {mode === "edit" ? "수정" : "저장"}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
