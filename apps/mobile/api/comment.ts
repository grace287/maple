// api/comment.ts
// Event comment API
import api from "./client";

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

export const commentApi = {
  /**
   * Add comment to event
   */
  add: async (eventId: string, content: string): Promise<Comment> => {
    const res = await api.post(`/events/${eventId}/comments`, { content });
    return res.data;
  },

  /**
   * Get comments for event
   */
  list: async (eventId: string): Promise<CommentWithUser[]> => {
    const res = await api.get(`/events/${eventId}/comments`);
    return res.data;
  },

  /**
   * Delete comment
   */
  remove: async (commentId: string): Promise<{ message: string }> => {
    const res = await api.delete(`/events/comments/${commentId}`);
    return res.data;
  },
};
