// api/subscription.ts
// Subscription API
import api from "./client";

export interface SubscriptionStatus {
  status: "subscribed" | "unsubscribed";
}

export const subscriptionApi = {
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
