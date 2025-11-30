// api/event.ts
// Event CRUD API
import api from "./client";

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
  startAt: string;
  endAt: string;
  isPublic: boolean;
}

export interface EventUpdatePayload {
  title?: string;
  description?: string;
  startAt?: string;
  endAt?: string;
  isPublic?: boolean;
}

export const eventApi = {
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
  detail: async (id: string): Promise<Event> => {
    const res = await api.get(`/events/${id}`);
    return res.data;
  },

  /**
   * Update event
   */
  update: async (id: string, payload: EventUpdatePayload): Promise<Event> => {
    const res = await api.put(`/events/${id}`, payload);
    return res.data;
  },

  /**
   * Delete event
   */
  remove: async (id: string): Promise<{ message: string }> => {
    const res = await api.delete(`/events/${id}`);
    return res.data;
  },
};
