// api/calendar.ts
// Calendar CRUD API
import api from "./client";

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
}

export interface EventSummary {
  id: string;
  title: string;
  startAt: string;
  endAt: string;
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

export const calendarApi = {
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
   * Get subscribed calendars
   */
  subscribed: async (): Promise<Calendar[]> => {
    const res = await api.get("/calendars/subscribed");
    return res.data;
  },

  /**
   * Get calendar detail with events
   */
  detail: async (id: string): Promise<CalendarWithEvents> => {
    const res = await api.get(`/calendars/${id}`);
    return res.data;
  },

  /**
   * Update calendar
   */
  update: async (id: string, payload: CalendarUpdatePayload): Promise<Calendar> => {
    const res = await api.put(`/calendars/${id}`, payload);
    return res.data;
  },

  /**
   * Delete calendar
   */
  remove: async (id: string): Promise<{ message: string }> => {
    const res = await api.delete(`/calendars/${id}`);
    return res.data;
  },
};
