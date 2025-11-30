// ==============================================
// Maple Event Store - Event CRUD / Selected Event
// ==============================================
import { create } from 'zustand';
import type { CalendarEvent, Comment } from './types';

export interface EventState {
  // State
  events: CalendarEvent[];
  eventsByDate: Record<string, CalendarEvent[]>; // 'YYYY-MM-DD' -> events
  selectedEvent: CalendarEvent | null;
  comments: Comment[];
  isLoading: boolean;
  error: string | null;

  // Actions
  setEvents: (events: CalendarEvent[]) => void;
  addEvent: (event: CalendarEvent) => void;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  removeEvent: (id: string) => void;
  selectEvent: (event: CalendarEvent | null) => void;
  setComments: (comments: Comment[]) => void;
  addComment: (comment: Comment) => void;
  removeComment: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

// Helper: 날짜별로 이벤트 그룹화
function groupEventsByDate(events: CalendarEvent[]): Record<string, CalendarEvent[]> {
  const grouped: Record<string, CalendarEvent[]> = {};

  events.forEach((event) => {
    const dateKey = event.startAt.split('T')[0]; // 'YYYY-MM-DD'
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(event);
  });

  // 각 날짜별로 시간순 정렬
  Object.keys(grouped).forEach((dateKey) => {
    grouped[dateKey].sort(
      (a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime()
    );
  });

  return grouped;
}

const initialState = {
  events: [],
  eventsByDate: {},
  selectedEvent: null,
  comments: [],
  isLoading: false,
  error: null,
};

export const useEventStore = create<EventState>((set, get) => ({
  ...initialState,

  setEvents: (events) => {
    set({
      events,
      eventsByDate: groupEventsByDate(events),
      error: null,
    });
  },

  addEvent: (event) => {
    const newEvents = [...get().events, event];
    set({
      events: newEvents,
      eventsByDate: groupEventsByDate(newEvents),
    });
  },

  updateEvent: (id, updates) => {
    const newEvents = get().events.map((e) =>
      e.id === id ? { ...e, ...updates } : e
    );
    set({
      events: newEvents,
      eventsByDate: groupEventsByDate(newEvents),
      selectedEvent:
        get().selectedEvent?.id === id
          ? { ...get().selectedEvent!, ...updates }
          : get().selectedEvent,
    });
  },

  removeEvent: (id) => {
    const newEvents = get().events.filter((e) => e.id !== id);
    set({
      events: newEvents,
      eventsByDate: groupEventsByDate(newEvents),
      selectedEvent: get().selectedEvent?.id === id ? null : get().selectedEvent,
    });
  },

  selectEvent: (event) => {
    set({ selectedEvent: event, comments: [] });
  },

  setComments: (comments) => {
    set({ comments });
  },

  addComment: (comment) => {
    set((state) => ({ comments: [...state.comments, comment] }));
  },

  removeComment: (id) => {
    set((state) => ({ comments: state.comments.filter((c) => c.id !== id) }));
  },

  setLoading: (isLoading) => {
    set({ isLoading });
  },

  setError: (error) => {
    set({ error, isLoading: false });
  },

  reset: () => {
    set(initialState);
  },
}));

// Selector hooks
export const useEvents = () => useEventStore((state) => state.events);
export const useEventsByDate = () => useEventStore((state) => state.eventsByDate);
export const useSelectedEvent = () => useEventStore((state) => state.selectedEvent);
export const useEventComments = () => useEventStore((state) => state.comments);
export const useEventLoading = () => useEventStore((state) => state.isLoading);

// Derived selectors
export const useEventsForDate = (dateKey: string) =>
  useEventStore((state) => state.eventsByDate[dateKey] ?? []);

export const useEventsForCalendar = (calendarId: string) =>
  useEventStore((state) => state.events.filter((e) => e.calendarId === calendarId));

export const useUpcomingEvents = (limit = 5) =>
  useEventStore((state) => {
    const now = new Date().toISOString();
    return state.events
      .filter((e) => e.startAt >= now)
      .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime())
      .slice(0, limit);
  });

export const useEventsInRange = (startDate: string, endDate: string) =>
  useEventStore((state) =>
    state.events.filter((e) => e.startAt >= startDate && e.startAt <= endDate)
  );
