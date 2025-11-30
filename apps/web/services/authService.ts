// services/authService.ts
// Authentication service for Supabase JWT verification
import api from "@/lib/axios";

export interface TokenVerifyResponse {
  id: string;
  email: string;
  nickname: string;
  avatarUrl?: string;
  birthday?: string;
}

export const authService = {
  /**
   * Verify Supabase access token with backend
   */
  verifyToken: async (accessToken: string): Promise<TokenVerifyResponse> => {
    const res = await api.post("/auth/verify", { access_token: accessToken });
    return res.data;
  },
};
