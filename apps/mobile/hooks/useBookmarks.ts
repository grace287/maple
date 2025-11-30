// hooks/useBookmarks.ts
// Bookmark (D-day) hooks with React Query
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { bookmarkApi } from "@/api";

/**
 * Hook for fetching user's bookmarks (D-day list)
 */
export function useBookmarks() {
  return useQuery({
    queryKey: ["bookmarks"],
    queryFn: bookmarkApi.list,
    staleTime: 1000 * 60 * 1, // 1 minute
  });
}

/**
 * Hook for bookmark mutations
 */
export function useBookmarkMutations() {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: (eventId: string) => bookmarkApi.add(eventId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (eventId: string) => bookmarkApi.remove(eventId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });

  return {
    addBookmark: addMutation.mutateAsync,
    removeBookmark: removeMutation.mutateAsync,
    isAdding: addMutation.isPending,
    isRemoving: removeMutation.isPending,
  };
}
