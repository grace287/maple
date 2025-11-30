// api/member.ts
// Calendar member (admin) management API
import api from "./client";

export type CalendarRole = "OWNER" | "EDITOR";

export interface CalendarMember {
  id: string;
  userId: string;
  calendarId: string;
  role: CalendarRole;
  createdAt: string;
}

export interface CalendarMemberWithUser extends CalendarMember {
  userNickname: string;
  userAvatarUrl?: string;
}

export interface MemberAddPayload {
  userId: string;
  role: CalendarRole;
}

export const memberApi = {
  /**
   * Add member to calendar
   */
  add: async (calendarId: string, payload: MemberAddPayload): Promise<CalendarMember> => {
    const res = await api.post(`/calendars/${calendarId}/members`, payload);
    return res.data;
  },

  /**
   * Get calendar members
   */
  list: async (calendarId: string): Promise<CalendarMemberWithUser[]> => {
    const res = await api.get(`/calendars/${calendarId}/members`);
    return res.data;
  },

  /**
   * Remove member from calendar
   */
  remove: async (calendarId: string, userId: string): Promise<{ message: string }> => {
    const res = await api.delete(`/calendars/${calendarId}/members/${userId}`);
    return res.data;
  },
};
