// services/subscriptionService.ts
// Calendar subscription management
import api from "@/lib/axios";

export interface SubscriptionStatus {
  status: "subscribed" | "unsubscribed";
}

export interface Subscription {
  id: string;
  userId: string;
  calendarId: string;
  createdAt: string;
}

export const subscriptionService = {
  /**
   * Subscribe to a public calendar
   */
  subscribe: async (calendarId: string): Promise<SubscriptionStatus> => {
    const res = await api.post(`/subscriptions/${calendarId}`);
    return res.data;
  },

  /**
   * Unsubscribe from a calendar
   */
  unsubscribe: async (calendarId: string): Promise<SubscriptionStatus> => {
    const res = await api.delete(`/subscriptions/${calendarId}`);
    return res.data;
  },
};
