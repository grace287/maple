// store/authStore.ts
// Zustand store for authentication state
import { create } from "zustand";
import * as SecureStore from "expo-secure-store";

export interface AuthUser {
  id: string;
  email: string;
  nickname: string;
  avatarUrl?: string;
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  setToken: (token: string | null) => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  logout: () => Promise<void>;
  loadToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  isLoading: true,
  isAuthenticated: false,

  setToken: async (token) => {
    if (token) {
      await SecureStore.setItemAsync("access_token", token);
      set({ token, isAuthenticated: true });
    } else {
      await SecureStore.deleteItemAsync("access_token");
      set({ token: null, isAuthenticated: false, user: null });
    }
  },

  setUser: (user) => {
    set({ user });
  },

  logout: async () => {
    await SecureStore.deleteItemAsync("access_token");
    set({ token: null, user: null, isAuthenticated: false });
  },

  loadToken: async () => {
    set({ isLoading: true });
    try {
      const token = await SecureStore.getItemAsync("access_token");
      if (token) {
        set({ token, isAuthenticated: true });
      }
    } catch (error) {
      console.error("Failed to load token:", error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
