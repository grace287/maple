"use client";

import { create } from "zustand";

// FullCalendar용 이벤트 타입
export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  allDay?: boolean;
  color?: string;
  calendarId: string;
  calendarName?: string;
  location?: string;
  description?: string;
}

// API 요청/응답 타입
interface EventCreateInput {
  title: string;
  calendarId: string;
  startAt: string;
  endAt: string;
  allDay?: boolean;
  location?: string;
  description?: string;
  isPublic?: boolean;
}

interface EventUpdateInput {
  title?: string;
  startAt?: string;
  endAt?: string;
  allDay?: boolean;
  location?: string;
  description?: string;
}

// Mock API service (실제 FastAPI 연동 시 대체)
const eventService = {
  listByCalendar: async (calendarId: string): Promise<any[]> => {
    // TODO: 실제 API 호출로 대체
    // return await fetch(`/api/calendars/${calendarId}/events`).then(r => r.json());
    
    // Mock 데이터
    const mockEvents: Record<string, any[]> = {
      "1": [
        {
          id: "evt-1",
          title: "팀 미팅",
          startAt: new Date(2025, 11, 2, 10, 0).toISOString(),
          endAt: new Date(2025, 11, 2, 11, 0).toISOString(),
          calendarId: "1",
          calendarName: "개인 일정",
          color: "#3B82F6",
        },
        {
          id: "evt-2",
          title: "프로젝트 마감",
          startAt: new Date(2025, 11, 5).toISOString(),
          endAt: new Date(2025, 11, 5).toISOString(),
          calendarId: "1",
          calendarName: "개인 일정",
          color: "#3B82F6",
          allDay: true,
        },
      ],
      "2": [
        {
          id: "evt-3",
          title: "업무 회의",
          startAt: new Date(2025, 11, 3, 14, 0).toISOString(),
          endAt: new Date(2025, 11, 3, 15, 30).toISOString(),
          calendarId: "2",
          calendarName: "업무",
          color: "#22C55E",
        },
      ],
      "3": [
        {
          id: "evt-4",
          title: "LE SSERAFIM 팬미팅",
          startAt: new Date(2025, 11, 15, 18, 0).toISOString(),
          endAt: new Date(2025, 11, 15, 21, 0).toISOString(),
          calendarId: "3",
          calendarName: "LE SSERAFIM",
          color: "#A855F7",
          location: "서울 올림픽공원",
        },
        {
          id: "evt-5",
          title: "음방 출연",
          startAt: new Date(2025, 11, 8, 17, 0).toISOString(),
          endAt: new Date(2025, 11, 8, 19, 0).toISOString(),
          calendarId: "3",
          calendarName: "LE SSERAFIM",
          color: "#A855F7",
        },
      ],
      "4": [
        {
          id: "evt-6",
          title: "NewJeans 콘서트",
          startAt: new Date(2025, 11, 20, 19, 0).toISOString(),
          endAt: new Date(2025, 11, 20, 22, 0).toISOString(),
          calendarId: "4",
          calendarName: "NewJeans",
          color: "#EC4899",
          location: "잠실 종합운동장",
        },
      ],
    };
    
    return mockEvents[calendarId] || [];
  },

  create: async (data: EventCreateInput): Promise<any> => {
    // TODO: 실제 API 호출로 대체
    // return await fetch('/api/events', { method: 'POST', body: JSON.stringify(data) }).then(r => r.json());
    
    return {
      id: `evt-${Date.now()}`,
      title: data.title,
      startAt: data.startAt,
      endAt: data.endAt,
      calendarId: data.calendarId,
      allDay: data.allDay,
      location: data.location,
      description: data.description,
    };
  },

  update: async (id: string, data: EventUpdateInput): Promise<any> => {
    // TODO: 실제 API 호출로 대체
    // return await fetch(`/api/events/${id}`, { method: 'PATCH', body: JSON.stringify(data) }).then(r => r.json());
    
    return { id, ...data };
  },

  delete: async (id: string): Promise<void> => {
    // TODO: 실제 API 호출로 대체
    // await fetch(`/api/events/${id}`, { method: 'DELETE' });
  },
};

// Zustand Store
interface CalendarEventsState {
  events: CalendarEvent[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchEvents: (calendarIds: string[]) => Promise<void>;
  createEvent: (data: Omit<CalendarEvent, "id">) => Promise<CalendarEvent>;
  updateEvent: (id: string, data: Partial<CalendarEvent>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  clearEvents: () => void;
}

export const useCalendarEvents = create<CalendarEventsState>((set, get) => ({
  events: [],
  isLoading: false,
  error: null,

  fetchEvents: async (calendarIds: string[]) => {
    set({ isLoading: true, error: null });
    
    try {
      const allEvents: CalendarEvent[] = [];
      
      for (const calendarId of calendarIds) {
        const response = await eventService.listByCalendar(calendarId);
        const formatted = response.map((e: any) => ({
          id: e.id,
          title: e.title,
          start: e.startAt,
          end: e.endAt,
          allDay: e.allDay || false,
          color: e.color,
          calendarId: e.calendarId,
          calendarName: e.calendarName,
          location: e.location,
          description: e.description,
        }));
        allEvents.push(...formatted);
      }
      
      set({ events: allEvents, isLoading: false });
    } catch (error) {
      set({ error: "이벤트를 불러오는데 실패했습니다.", isLoading: false });
    }
  },

  createEvent: async (data) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await eventService.create({
        title: data.title,
        calendarId: data.calendarId,
        startAt: data.start,
        endAt: data.end,
        allDay: data.allDay,
        location: data.location,
        description: data.description,
        isPublic: true,
      });

      const newEvent: CalendarEvent = {
        id: response.id,
        title: response.title,
        start: response.startAt,
        end: response.endAt,
        allDay: response.allDay,
        color: data.color,
        calendarId: response.calendarId,
        calendarName: data.calendarName,
        location: response.location,
        description: response.description,
      };

      set((state) => ({
        events: [...state.events, newEvent],
        isLoading: false,
      }));
      
      return newEvent;
    } catch (error) {
      set({ error: "이벤트 생성에 실패했습니다.", isLoading: false });
      throw error;
    }
  },

  updateEvent: async (id, data) => {
    const previousEvents = get().events;
    
    // Optimistic update
    set((state) => ({
      events: state.events.map((event) =>
        event.id === id ? { ...event, ...data } : event
      ),
    }));

    try {
      await eventService.update(id, {
        title: data.title,
        startAt: data.start,
        endAt: data.end,
        allDay: data.allDay,
        location: data.location,
        description: data.description,
      });
    } catch (error) {
      // Rollback on error
      set({ events: previousEvents, error: "이벤트 수정에 실패했습니다." });
      throw error;
    }
  },

  deleteEvent: async (id) => {
    const previousEvents = get().events;
    
    // Optimistic update
    set((state) => ({
      events: state.events.filter((event) => event.id !== id),
    }));

    try {
      await eventService.delete(id);
    } catch (error) {
      // Rollback on error
      set({ events: previousEvents, error: "이벤트 삭제에 실패했습니다." });
      throw error;
    }
  },

  clearEvents: () => set({ events: [], error: null }),
}));
