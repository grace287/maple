// services/calendarService.ts
// Calendar CRUD operations
import api from "@/lib/axios";

export interface Calendar {
  id: string;
  name: string;
  color: string;
  isPublic: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarWithEvents extends Calendar {
  events: EventSummary[];
  members?: CalendarMember[];
}

export interface EventSummary {
  id: string;
  title: string;
  startAt: string;
  endAt: string;
}

export interface CalendarMember {
  id: string;
  userId: string;
  calendarId: string;
  role: "OWNER" | "EDITOR";
  createdAt: string;
}

export interface CalendarCreatePayload {
  name: string;
  color: string;
  isPublic: boolean;
}

export interface CalendarUpdatePayload {
  name?: string;
  color?: string;
  isPublic?: boolean;
}

export interface CalendarSearchResult {
  calendarId: string;
  calendarName: string;
  ownerNickname: string;
  isSubscribed: boolean;
}

export const calendarService = {
  /**
   * Create a new calendar
   */
  create: async (payload: CalendarCreatePayload): Promise<Calendar> => {
    const res = await api.post("/calendars", payload);
    return res.data;
  },

  /**
   * Get calendars owned by current user
   */
  mine: async (): Promise<Calendar[]> => {
    const res = await api.get("/calendars/mine");
    return res.data;
  },

  /**
   * Get calendars subscribed by current user
   */
  subscribed: async (): Promise<Calendar[]> => {
    const res = await api.get("/calendars/subscribed");
    return res.data;
  },

  /**
   * Get calendar detail with events
   */
  detail: async (calendarId: string): Promise<CalendarWithEvents> => {
    const res = await api.get(`/calendars/${calendarId}`);
    return res.data;
  },

  /**
   * Update calendar
   */
  update: async (calendarId: string, payload: CalendarUpdatePayload): Promise<Calendar> => {
    const res = await api.put(`/calendars/${calendarId}`, payload);
    return res.data;
  },

  /**
   * Delete calendar
   */
  remove: async (calendarId: string): Promise<{ message: string }> => {
    const res = await api.delete(`/calendars/${calendarId}`);
    return res.data;
  },

  /**
   * Search public calendars
   */
  search: async (query: string): Promise<CalendarSearchResult[]> => {
    const res = await api.get(`/calendars/search?q=${encodeURIComponent(query)}`);
    return res.data;
  },
};
