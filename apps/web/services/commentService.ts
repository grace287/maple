// services/commentService.ts
// Event comment operations
import api from "@/lib/axios";

export interface Comment {
  id: string;
  content: string;
  eventId: string;
  userId: string;
  createdAt: string;
}

export interface CommentWithUser extends Comment {
  userNickname: string;
  userAvatarUrl?: string;
}

export interface CommentCreatePayload {
  content: string;
}

export const commentService = {
  /**
   * Add comment to event
   */
  add: async (eventId: string, payload: CommentCreatePayload): Promise<Comment> => {
    const res = await api.post(`/events/${eventId}/comments`, payload);
    return res.data;
  },

  /**
   * Get all comments for an event
   */
  list: async (eventId: string): Promise<CommentWithUser[]> => {
    const res = await api.get(`/events/${eventId}/comments`);
    return res.data;
  },

  /**
   * Delete comment (own comment only)
   */
  remove: async (commentId: string): Promise<{ message: string }> => {
    const res = await api.delete(`/events/comments/${commentId}`);
    return res.data;
  },
};
