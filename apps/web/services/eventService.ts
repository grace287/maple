// services/eventService.ts
// Event CRUD operations
import api from "@/lib/axios";

export interface Event {
  id: string;
  title: string;
  description?: string;
  startAt: string;
  endAt: string;
  isPublic: boolean;
  calendarId: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventCreatePayload {
  calendarId: string;
  title: string;
  description?: string;
  startAt: string; // ISO datetime
  endAt: string;   // ISO datetime
  isPublic: boolean;
}

export interface EventUpdatePayload {
  title?: string;
  description?: string;
  startAt?: string;
  endAt?: string;
  isPublic?: boolean;
}

export interface EventWithCalendar extends Event {
  calendarName: string;
  calendarColor: string;
}

export const eventService = {
  /**
   * Create a new event
   */
  create: async (payload: EventCreatePayload): Promise<Event> => {
    const res = await api.post("/events", payload);
    return res.data;
  },

  /**
   * Get event detail
   */
  detail: async (eventId: string): Promise<Event> => {
    const res = await api.get(`/events/${eventId}`);
    return res.data;
  },

  /**
   * Update event
   */
  update: async (eventId: string, payload: EventUpdatePayload): Promise<Event> => {
    const res = await api.put(`/events/${eventId}`, payload);
    return res.data;
  },

  /**
   * Delete event
   */
  remove: async (eventId: string): Promise<{ message: string }> => {
    const res = await api.delete(`/events/${eventId}`);
    return res.data;
  },
};
