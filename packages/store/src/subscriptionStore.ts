// ==============================================
// Maple Subscription Store - Subscribe / Unsubscribe
// ==============================================
import { create } from 'zustand';
import type { Subscription } from './types';

export interface SubscriptionState {
  // State
  subscriptions: Subscription[];
  isLoading: boolean;
  error: string | null;

  // Actions
  setSubscriptions: (subscriptions: Subscription[]) => void;
  addSubscription: (subscription: Subscription) => void;
  removeSubscription: (calendarId: string) => void;
  updateNotification: (calendarId: string, enabled: boolean) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  subscriptions: [],
  isLoading: false,
  error: null,
};

export const useSubscriptionStore = create<SubscriptionState>((set, get) => ({
  ...initialState,

  setSubscriptions: (subscriptions) => {
    set({ subscriptions, error: null });
  },

  addSubscription: (subscription) => {
    set((state) => ({
      subscriptions: [...state.subscriptions, subscription],
    }));
  },

  removeSubscription: (calendarId) => {
    set((state) => ({
      subscriptions: state.subscriptions.filter((s) => s.calendarId !== calendarId),
    }));
  },

  updateNotification: (calendarId, enabled) => {
    set((state) => ({
      subscriptions: state.subscriptions.map((s) =>
        s.calendarId === calendarId ? { ...s, notifyEnabled: enabled } : s
      ),
    }));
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
export const useSubscriptions = () =>
  useSubscriptionStore((state) => state.subscriptions);
export const useSubscriptionLoading = () =>
  useSubscriptionStore((state) => state.isLoading);

// Derived selectors
export const useIsSubscribed = (calendarId: string) =>
  useSubscriptionStore((state) =>
    state.subscriptions.some((s) => s.calendarId === calendarId)
  );

export const useSubscriptionForCalendar = (calendarId: string) =>
  useSubscriptionStore((state) =>
    state.subscriptions.find((s) => s.calendarId === calendarId) ?? null
  );

export const useSubscribedCalendarIds = () =>
  useSubscriptionStore((state) => state.subscriptions.map((s) => s.calendarId));
