// ==============================================
// Maple UI Store - Modal / Sidebar / View State
// ==============================================
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type CalendarView = 'month' | 'week' | 'day' | 'list';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface ModalState {
  isOpen: boolean;
  type: 'event' | 'calendar' | 'confirm' | 'search' | null;
  data?: Record<string, unknown>;
}

export interface UIState {
  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;

  // Modal
  modal: ModalState;

  // Calendar View
  currentView: CalendarView;
  selectedDate: string | null; // 'YYYY-MM-DD'
  viewingMonth: string; // 'YYYY-MM'

  // Theme
  theme: ThemeMode;

  // Mobile specific
  bottomSheetOpen: boolean;

  // Actions - Sidebar
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapsed: () => void;

  // Actions - Modal
  openModal: (type: ModalState['type'], data?: Record<string, unknown>) => void;
  closeModal: () => void;

  // Actions - Calendar View
  setView: (view: CalendarView) => void;
  setSelectedDate: (date: string | null) => void;
  setViewingMonth: (month: string) => void;
  goToToday: () => void;
  goToPrevMonth: () => void;
  goToNextMonth: () => void;

  // Actions - Theme
  setTheme: (theme: ThemeMode) => void;

  // Actions - Mobile
  setBottomSheetOpen: (open: boolean) => void;

  // Reset
  reset: () => void;
}

function getCurrentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

const initialState = {
  sidebarOpen: true,
  sidebarCollapsed: false,
  modal: { isOpen: false, type: null, data: undefined },
  currentView: 'month' as CalendarView,
  selectedDate: null,
  viewingMonth: getCurrentMonth(),
  theme: 'system' as ThemeMode,
  bottomSheetOpen: false,
};

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // Sidebar
      toggleSidebar: () => {
        set((state) => ({ sidebarOpen: !state.sidebarOpen }));
      },

      setSidebarOpen: (open) => {
        set({ sidebarOpen: open });
      },

      toggleSidebarCollapsed: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
      },

      // Modal
      openModal: (type, data) => {
        set({ modal: { isOpen: true, type, data } });
      },

      closeModal: () => {
        set({ modal: { isOpen: false, type: null, data: undefined } });
      },

      // Calendar View
      setView: (view) => {
        set({ currentView: view });
      },

      setSelectedDate: (date) => {
        set({ selectedDate: date });
        // 선택한 날짜의 월로 자동 이동
        if (date) {
          const [year, month] = date.split('-');
          set({ viewingMonth: `${year}-${month}` });
        }
      },

      setViewingMonth: (month) => {
        set({ viewingMonth: month });
      },

      goToToday: () => {
        const today = getTodayDate();
        set({
          selectedDate: today,
          viewingMonth: getCurrentMonth(),
        });
      },

      goToPrevMonth: () => {
        const [year, month] = get().viewingMonth.split('-').map(Number);
        const prevDate = new Date(year, month - 2, 1);
        set({
          viewingMonth: `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`,
        });
      },

      goToNextMonth: () => {
        const [year, month] = get().viewingMonth.split('-').map(Number);
        const nextDate = new Date(year, month, 1);
        set({
          viewingMonth: `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, '0')}`,
        });
      },

      // Theme
      setTheme: (theme) => {
        set({ theme });
      },

      // Mobile
      setBottomSheetOpen: (open) => {
        set({ bottomSheetOpen: open });
      },

      // Reset
      reset: () => {
        set({
          ...initialState,
          viewingMonth: getCurrentMonth(),
        });
      },
    }),
    {
      name: 'maple-ui',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined'
          ? localStorage
          : { getItem: () => null, setItem: () => {}, removeItem: () => {} }
      ),
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        currentView: state.currentView,
        theme: state.theme,
      }),
    }
  )
);

// Selector hooks
export const useSidebarOpen = () => useUIStore((state) => state.sidebarOpen);
export const useSidebarCollapsed = () => useUIStore((state) => state.sidebarCollapsed);
export const useModal = () => useUIStore((state) => state.modal);
export const useCurrentView = () => useUIStore((state) => state.currentView);
export const useSelectedDate = () => useUIStore((state) => state.selectedDate);
export const useViewingMonth = () => useUIStore((state) => state.viewingMonth);
export const useTheme = () => useUIStore((state) => state.theme);
export const useBottomSheetOpen = () => useUIStore((state) => state.bottomSheetOpen);

// Derived selectors
export const useIsModalOpen = (type?: ModalState['type']) =>
  useUIStore((state) =>
    type ? state.modal.isOpen && state.modal.type === type : state.modal.isOpen
  );
