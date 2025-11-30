// api/auth.ts
// Authentication API for Supabase JWT verification
import api from "./client";

export interface TokenVerifyResponse {
  id: string;
  email: string;
  nickname: string;
  avatarUrl?: string;
  birthday?: string;
}

export const authApi = {
  /**
   * Verify Supabase access token with backend
   */
  verify: async (accessToken: string): Promise<TokenVerifyResponse> => {
    const res = await api.post("/auth/verify", { access_token: accessToken });
    return res.data;
  },
};
