// hooks/useAuth.ts
// Authentication hook with React Query
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi, authApi } from "@/api";
import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";

export function useAuth() {
  const { token, user, isAuthenticated, setUser, setToken, logout, loadToken, isLoading } =
    useAuthStore();
  const queryClient = useQueryClient();

  // Load token on mount
  useEffect(() => {
    loadToken();
  }, []);

  // Fetch user profile when authenticated
  const userQuery = useQuery({
    queryKey: ["user", "me"],
    queryFn: userApi.me,
    enabled: isAuthenticated && !!token,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // Update user in store when fetched
  useEffect(() => {
    if (userQuery.data) {
      setUser({
        id: userQuery.data.id,
        email: userQuery.data.email,
        nickname: userQuery.data.nickname,
        avatarUrl: userQuery.data.avatarUrl,
      });
    }
  }, [userQuery.data]);

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async (accessToken: string) => {
      const verified = await authApi.verify(accessToken);
      await setToken(accessToken);
      return verified;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user", "me"] });
    },
  });

  // Logout handler
  const handleLogout = async () => {
    await logout();
    queryClient.clear();
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading: isLoading || userQuery.isLoading,
    login: loginMutation.mutateAsync,
    logout: handleLogout,
    refetchUser: userQuery.refetch,
  };
}
