// ==============================================
// Maple Calendar Store - My Calendars / Subscribed / Active
// ==============================================
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Calendar } from './types';

export interface CalendarState {
  // State
  myCalendars: Calendar[];
  subscribedCalendars: Calendar[];
  activeCalendarIds: string[]; // 현재 UI에 표시되는 캘린더 ID 목록
  selectedCalendar: Calendar | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setMyCalendars: (calendars: Calendar[]) => void;
  setSubscribedCalendars: (calendars: Calendar[]) => void;
  addMyCalendar: (calendar: Calendar) => void;
  updateMyCalendar: (id: string, updates: Partial<Calendar>) => void;
  removeMyCalendar: (id: string) => void;
  toggleActiveCalendar: (id: string) => void;
  setActiveCalendars: (ids: string[]) => void;
  selectCalendar: (calendar: Calendar | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  myCalendars: [],
  subscribedCalendars: [],
  activeCalendarIds: [],
  selectedCalendar: null,
  isLoading: false,
  error: null,
};

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setMyCalendars: (calendars) => {
        set({ myCalendars: calendars, error: null });
        // 처음 로드 시 모든 내 캘린더 활성화
        const currentActive = get().activeCalendarIds;
        if (currentActive.length === 0) {
          set({ activeCalendarIds: calendars.map((c) => c.id) });
        }
      },

      setSubscribedCalendars: (calendars) => {
        set({ subscribedCalendars: calendars, error: null });
      },

      addMyCalendar: (calendar) => {
        set((state) => ({
          myCalendars: [...state.myCalendars, calendar],
          activeCalendarIds: [...state.activeCalendarIds, calendar.id],
        }));
      },

      updateMyCalendar: (id, updates) => {
        set((state) => ({
          myCalendars: state.myCalendars.map((cal) =>
            cal.id === id ? { ...cal, ...updates } : cal
          ),
        }));
      },

      removeMyCalendar: (id) => {
        set((state) => ({
          myCalendars: state.myCalendars.filter((cal) => cal.id !== id),
          activeCalendarIds: state.activeCalendarIds.filter((cid) => cid !== id),
        }));
      },

      toggleActiveCalendar: (id) => {
        const { activeCalendarIds } = get();
        if (activeCalendarIds.includes(id)) {
          set({ activeCalendarIds: activeCalendarIds.filter((cid) => cid !== id) });
        } else {
          set({ activeCalendarIds: [...activeCalendarIds, id] });
        }
      },

      setActiveCalendars: (ids) => {
        set({ activeCalendarIds: ids });
      },

      selectCalendar: (calendar) => {
        set({ selectedCalendar: calendar });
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
    }),
    {
      name: 'maple-calendars',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined'
          ? localStorage
          : { getItem: () => null, setItem: () => {}, removeItem: () => {} }
      ),
      partialize: (state) => ({
        activeCalendarIds: state.activeCalendarIds,
      }),
    }
  )
);

// Selector hooks
export const useMyCalendars = () => useCalendarStore((state) => state.myCalendars);
export const useSubscribedCalendars = () =>
  useCalendarStore((state) => state.subscribedCalendars);
export const useActiveCalendarIds = () =>
  useCalendarStore((state) => state.activeCalendarIds);
export const useSelectedCalendar = () =>
  useCalendarStore((state) => state.selectedCalendar);

// Derived selectors
export const useAllCalendars = () =>
  useCalendarStore((state) => [...state.myCalendars, ...state.subscribedCalendars]);

export const useActiveCalendars = () =>
  useCalendarStore((state) => {
    const all = [...state.myCalendars, ...state.subscribedCalendars];
    return all.filter((cal) => state.activeCalendarIds.includes(cal.id));
  });

export const useCalendarById = (id: string) =>
  useCalendarStore((state) => {
    const all = [...state.myCalendars, ...state.subscribedCalendars];
    return all.find((cal) => cal.id === id) ?? null;
  });
