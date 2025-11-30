// api/user.ts
// User profile API
import api from "./client";

export interface User {
  id: string;
  email: string;
  nickname: string;
  name?: string;
  birthday?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserUpdatePayload {
  nickname?: string;
  name?: string;
  birthday?: string;
  avatarUrl?: string;
}

export interface UserPublic {
  id: string;
  nickname: string;
  avatarUrl?: string;
}

export const userApi = {
  /**
   * Get current user profile
   */
  me: async (): Promise<User> => {
    const res = await api.get("/users/me");
    return res.data;
  },

  /**
   * Update user profile
   */
  update: async (payload: UserUpdatePayload): Promise<User> => {
    const res = await api.put("/users/me", payload);
    return res.data;
  },

  /**
   * Search users by nickname
   */
  search: async (nickname: string): Promise<UserPublic[]> => {
    const res = await api.get(`/users/search?nickname=${encodeURIComponent(nickname)}`);
    return res.data;
  },
};
