// services/memberService.ts
// Calendar member (admin) management
import api from "@/lib/axios";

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

export const memberService = {
  /**
   * Add a member to calendar (owner only)
   */
  add: async (calendarId: string, payload: MemberAddPayload): Promise<CalendarMember> => {
    const res = await api.post(`/calendars/${calendarId}/members`, payload);
    return res.data;
  },

  /**
   * Get all members of a calendar
   */
  list: async (calendarId: string): Promise<CalendarMemberWithUser[]> => {
    const res = await api.get(`/calendars/${calendarId}/members`);
    return res.data;
  },

  /**
   * Remove a member from calendar (owner only)
   */
  remove: async (calendarId: string, userId: string): Promise<{ message: string }> => {
    const res = await api.delete(`/calendars/${calendarId}/members/${userId}`);
    return res.data;
  },
};
