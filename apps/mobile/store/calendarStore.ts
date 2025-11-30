// store/calendarStore.ts
// Zustand store for calendar state
import { create } from "zustand";
import type { Calendar } from "@/api/calendar";

interface CalendarState {
  myCalendars: Calendar[];
  subscribedCalendars: Calendar[];
  selectedCalendarId: string | null;

  // Actions
  setMyCalendars: (calendars: Calendar[]) => void;
  setSubscribedCalendars: (calendars: Calendar[]) => void;
  setSelectedCalendar: (id: string | null) => void;
  addCalendar: (calendar: Calendar) => void;
  updateCalendar: (id: string, data: Partial<Calendar>) => void;
  removeCalendar: (id: string) => void;
}

export const useCalendarStore = create<CalendarState>((set) => ({
  myCalendars: [],
  subscribedCalendars: [],
  selectedCalendarId: null,

  setMyCalendars: (calendars) => set({ myCalendars: calendars }),

  setSubscribedCalendars: (calendars) => set({ subscribedCalendars: calendars }),

  setSelectedCalendar: (id) => set({ selectedCalendarId: id }),

  addCalendar: (calendar) =>
    set((state) => ({
      myCalendars: [...state.myCalendars, calendar],
    })),

  updateCalendar: (id, data) =>
    set((state) => ({
      myCalendars: state.myCalendars.map((c) =>
        c.id === id ? { ...c, ...data } : c
      ),
    })),

  removeCalendar: (id) =>
    set((state) => ({
      myCalendars: state.myCalendars.filter((c) => c.id !== id),
    })),
}));
