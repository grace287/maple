"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { EventClickArg, DateSelectArg, EventDropArg } from "@fullcalendar/core";
import type { EventResizeDoneArg } from "@fullcalendar/interaction";
import { CalendarToolbar, type CalendarViewType } from "./CalendarToolbar";
import { useCalendarEvents, type CalendarEvent } from "./useCalendarEvents";
import { EventModalNew as EventModal } from "./EventModalNew";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getCalendarColor, getEventClassName, hexToRgba } from "@/styles/maple-theme";

// 캘린더 정보 타입
interface CalendarInfo {
  id: string;
  name: string;
  color: string;
}

interface MapleCalendarProps {
  activeCalendarIds: string[];
  calendars?: CalendarInfo[];
}

export function MapleCalendar({ 
  activeCalendarIds, 
  calendars = [] 
}: MapleCalendarProps) {
  const calendarRef = useRef<FullCalendar>(null);
  const [view, setView] = useState<CalendarViewType>("dayGridMonth");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [selectInfo, setSelectInfo] = useState<{ start: string; end: string } | null>(null);

  const { events, fetchEvents, createEvent, updateEvent, deleteEvent, isLoading } = useCalendarEvents();

  // 캘린더 변경 시 이벤트 로딩
  useEffect(() => {
    if (activeCalendarIds.length > 0) {
      fetchEvents(activeCalendarIds);
    }
  }, [activeCalendarIds, fetchEvents]);

  // FullCalendar API 가져오기
  const getCalendarApi = useCallback(() => {
    return calendarRef.current?.getApi();
  }, []);

  // 뷰 변경
  const handleViewChange = useCallback((newView: CalendarViewType) => {
    setView(newView);
    getCalendarApi()?.changeView(newView);
  }, [getCalendarApi]);

  // 이전
  const handlePrev = useCallback(() => {
    const api = getCalendarApi();
    api?.prev();
    setCurrentDate(api?.getDate() || new Date());
  }, [getCalendarApi]);

  // 다음
  const handleNext = useCallback(() => {
    const api = getCalendarApi();
    api?.next();
    setCurrentDate(api?.getDate() || new Date());
  }, [getCalendarApi]);

  // 오늘
  const handleToday = useCallback(() => {
    const api = getCalendarApi();
    api?.today();
    setCurrentDate(new Date());
  }, [getCalendarApi]);

  // 일정 클릭 → 상세/수정 모달
  const handleEventClick = useCallback((info: EventClickArg) => {
    const event = events.find(e => e.id === info.event.id);
    if (event) {
      setSelectedEvent(event);
      setSelectInfo(null);
      setIsModalOpen(true);
    }
  }, [events]);

  // 빈 영역 드래그 선택 → 새 일정 생성
  const handleSelect = useCallback((info: DateSelectArg) => {
    setSelectedEvent(null);
    setSelectInfo({
      start: info.startStr,
      end: info.endStr,
    });
    setIsModalOpen(true);
    
    // 선택 해제
    getCalendarApi()?.unselect();
  }, [getCalendarApi]);

  // 일정 드래그 이동
  const handleEventDrop = useCallback(async (info: EventDropArg) => {
    try {
      await updateEvent(info.event.id, {
        start: info.event.startStr,
        end: info.event.endStr || info.event.startStr,
      });
    } catch {
      // 실패 시 원래 위치로 복원
      info.revert();
    }
  }, [updateEvent]);

  // 일정 크기 조절 (시간 변경)
  const handleEventResize = useCallback(async (info: EventResizeDoneArg) => {
    try {
      await updateEvent(info.event.id, {
        start: info.event.startStr,
        end: info.event.endStr || info.event.startStr,
      });
    } catch {
      // 실패 시 원래 크기로 복원
      info.revert();
    }
  }, [updateEvent]);

  // 모달에서 일정 저장
  const handleModalSave = useCallback(async (data: any) => {
    const calendarInfo = calendars.find(c => c.id === data.calendarId);
    
    if (selectedEvent) {
      // 수정
      await updateEvent(selectedEvent.id, {
        title: data.title,
        start: data.startDate + (data.allDay ? "" : `T${data.startTime || "00:00"}`),
        end: data.endDate + (data.allDay ? "" : `T${data.endTime || "23:59"}`),
        allDay: data.allDay,
        location: data.location,
        description: data.description,
        calendarId: data.calendarId,
        color: calendarInfo?.color,
      });
    } else {
      // 생성
      await createEvent({
        title: data.title || "새 일정",
        start: data.startDate + (data.allDay ? "" : `T${data.startTime || "00:00"}`),
        end: data.endDate + (data.allDay ? "" : `T${data.endTime || "23:59"}`),
        allDay: data.allDay,
        calendarId: data.calendarId || activeCalendarIds[0],
        calendarName: calendarInfo?.name,
        color: calendarInfo?.color || "#3B82F6",
        location: data.location,
        description: data.description,
      });
    }
    
    setIsModalOpen(false);
    setSelectedEvent(null);
    setSelectInfo(null);
  }, [selectedEvent, activeCalendarIds, calendars, createEvent, updateEvent]);

  // 모달에서 일정 삭제
  const handleModalDelete = useCallback(async () => {
    if (selectedEvent) {
      await deleteEvent(selectedEvent.id);
      setIsModalOpen(false);
      setSelectedEvent(null);
    }
  }, [selectedEvent, deleteEvent]);

  // 새 일정 버튼
  const handleNewEvent = useCallback(() => {
    const now = new Date();
    setSelectedEvent(null);
    setSelectInfo({
      start: now.toISOString(),
      end: new Date(now.getTime() + 60 * 60 * 1000).toISOString(),
    });
    setIsModalOpen(true);
  }, []);

  // FullCalendar에 전달할 이벤트 형식으로 변환 (Maple 테마 적용)
  const calendarEvents = events.map(event => {
    const color = event.color || getCalendarColor(event.calendarId).hex;
    const eventType = (event as CalendarEvent & { type?: string }).type;
    
    return {
      id: event.id,
      title: event.title,
      start: event.start,
      end: event.end,
      allDay: event.allDay,
      backgroundColor: hexToRgba(color, 0.18),
      borderColor: color,
      textColor: "#1C1917",
      classNames: getEventClassName(eventType),
      extendedProps: {
        calendarId: event.calendarId,
        calendarName: event.calendarName,
        location: event.location,
        description: event.description,
        type: eventType,
        color: color,
      },
    };
  });

  // 초기 데이터 설정 (모달용)
  const getInitialData = () => {
    if (selectedEvent) {
      return {
        title: selectedEvent.title,
        startDate: selectedEvent.start.split("T")[0],
        startTime: selectedEvent.start.includes("T") 
          ? selectedEvent.start.split("T")[1]?.substring(0, 5) 
          : undefined,
        endDate: selectedEvent.end.split("T")[0],
        endTime: selectedEvent.end.includes("T") 
          ? selectedEvent.end.split("T")[1]?.substring(0, 5) 
          : undefined,
        allDay: selectedEvent.allDay,
        location: selectedEvent.location,
        description: selectedEvent.description,
        calendarId: selectedEvent.calendarId,
        color: selectedEvent.color,
      };
    }
    
    if (selectInfo) {
      return {
        startDate: selectInfo.start.split("T")[0],
        startTime: selectInfo.start.includes("T") 
          ? selectInfo.start.split("T")[1]?.substring(0, 5) 
          : "09:00",
        endDate: selectInfo.end.split("T")[0],
        endTime: selectInfo.end.includes("T") 
          ? selectInfo.end.split("T")[1]?.substring(0, 5) 
          : "10:00",
        calendarId: activeCalendarIds[0],
      };
    }
    
    return undefined;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-neutral-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-neutral-900">캘린더</h1>
          <Button
            variant="primary"
            size="sm"
            onClick={handleNewEvent}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            새 일정
          </Button>
        </div>
        
        <CalendarToolbar
          view={view}
          currentDate={currentDate}
          onViewChange={handleViewChange}
          onPrev={handlePrev}
          onNext={handleNext}
          onToday={handleToday}
        />
      </div>

      {/* Calendar */}
      <div className="p-4">
        {isLoading && (
          <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10">
            <div className="animate-spin h-8 w-8 border-4 border-[#E85D4C] border-t-transparent rounded-full" />
          </div>
        )}
        
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={view}
          locale="ko"
          headerToolbar={false} // 커스텀 툴바 사용
          height="auto"
          contentHeight={600}
          
          // 이벤트
          events={calendarEvents}
          
          // 인터랙션
          selectable={true}
          editable={true}
          eventResizableFromStart={true}
          selectMirror={true}
          dayMaxEvents={3}
          
          // 핸들러
          select={handleSelect}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          eventResize={handleEventResize}
          datesSet={(arg) => setCurrentDate(arg.view.currentStart)}
          
          // 스타일
          eventTimeFormat={{
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }}
          slotLabelFormat={{
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }}
          slotMinTime="00:00:00"
          slotMaxTime="24:00:00"
          allDaySlot={true}
          allDayText="종일"
          nowIndicator={true}
          
          // 요일 헤더
          dayHeaderFormat={{ weekday: "short" }}
          
          // 비즈니스 시간 표시
          businessHours={{
            daysOfWeek: [1, 2, 3, 4, 5],
            startTime: "09:00",
            endTime: "18:00",
          }}
        />
      </div>

      {/* Event Modal */}
      <EventModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSave={handleModalSave}
        onDelete={selectedEvent ? handleModalDelete : undefined}
        calendars={calendars.length > 0 ? calendars : [
          { id: "1", name: "개인 일정", color: "#3B82F6" },
          { id: "2", name: "업무", color: "#22C55E" },
        ]}
        initialData={getInitialData()}
        mode={selectedEvent ? "edit" : "create"}
      />
    </div>
  );
}
