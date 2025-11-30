// ==============================================
// Maple Store - Export All
// ==============================================

// Types
export * from './types';

// Auth Store
export {
  useAuthStore,
  useUser,
  useIsAuthenticated,
  useAuthToken,
  useAuthLoading,
  useAuthError,
} from './authStore';
export type { AuthState } from './authStore';

// Calendar Store
export {
  useCalendarStore,
  useMyCalendars,
  useSubscribedCalendars,
  useActiveCalendarIds,
  useSelectedCalendar,
  useAllCalendars,
  useActiveCalendars,
  useCalendarById,
} from './calendarStore';
export type { CalendarState } from './calendarStore';

// Event Store
export {
  useEventStore,
  useEvents,
  useEventsByDate,
  useSelectedEvent,
  useEventComments,
  useEventLoading,
  useEventsForDate,
  useEventsForCalendar,
  useUpcomingEvents,
  useEventsInRange,
} from './eventStore';
export type { EventState } from './eventStore';

// Subscription Store
export {
  useSubscriptionStore,
  useSubscriptions,
  useSubscriptionLoading,
  useIsSubscribed,
  useSubscriptionForCalendar,
  useSubscribedCalendarIds,
} from './subscriptionStore';
export type { SubscriptionState } from './subscriptionStore';

// UI Store
export {
  useUIStore,
  useSidebarOpen,
  useSidebarCollapsed,
  useModal,
  useCurrentView,
  useSelectedDate,
  useViewingMonth,
  useTheme,
  useBottomSheetOpen,
  useIsModalOpen,
} from './uiStore';
export type { UIState, CalendarView, ThemeMode, ModalState } from './uiStore';

// Action Hooks
export {
  useAuthActions,
  useCalendarActions,
  useEventActions,
  useSubscriptionActions,
  useUIActions,
} from './hooks';

// ==============================================
// Reset All Stores (Logout 시 사용)
// ==============================================
import { useAuthStore } from './authStore';
import { useCalendarStore } from './calendarStore';
import { useEventStore } from './eventStore';
import { useSubscriptionStore } from './subscriptionStore';
import { useUIStore } from './uiStore';

export function resetAllStores() {
  useAuthStore.getState().reset();
  useCalendarStore.getState().reset();
  useEventStore.getState().reset();
  useSubscriptionStore.getState().reset();
  useUIStore.getState().reset();
}
