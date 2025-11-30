// services/bookmarkService.ts
// Event bookmark (D-day) operations
import api from "@/lib/axios";

export interface Bookmark {
  id: string;
  userId: string;
  eventId: string;
  createdAt: string;
}

export interface BookmarkWithEvent extends Bookmark {
  eventTitle: string;
  eventStartAt: string;
  eventEndAt: string;
  calendarName: string;
  calendarColor: string;
  daysUntil: number; // D-day calculation
}

export interface BookmarkStatus {
  status: "bookmarked" | "removed";
}

export const bookmarkService = {
  /**
   * Add bookmark to event (D-day)
   */
  add: async (eventId: string): Promise<BookmarkStatus> => {
    const res = await api.post(`/bookmarks/${eventId}`);
    return res.data;
  },

  /**
   * Remove bookmark from event
   */
  remove: async (eventId: string): Promise<BookmarkStatus> => {
    const res = await api.delete(`/bookmarks/${eventId}`);
    return res.data;
  },

  /**
   * Get all bookmarks with D-day info
   */
  list: async (): Promise<BookmarkWithEvent[]> => {
    const res = await api.get("/bookmarks");
    return res.data;
  },
};
