// services/userService.ts
// User profile management service
import api from "@/lib/axios";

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

export const userService = {
  /**
   * Get current user profile
   */
  getMe: async (): Promise<User> => {
    const res = await api.get("/users/me");
    return res.data;
  },

  /**
   * Update current user profile
   */
  updateProfile: async (payload: UserUpdatePayload): Promise<User> => {
    const res = await api.put("/users/me", payload);
    return res.data;
  },

  /**
   * Search users by nickname (for member invitation)
   */
  searchByNickname: async (nickname: string): Promise<UserPublic[]> => {
    const res = await api.get(`/users/search?nickname=${encodeURIComponent(nickname)}`);
    return res.data;
  },
};
