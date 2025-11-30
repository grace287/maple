// hooks/useEvents.ts
// Event hooks with React Query
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { eventApi, type EventCreatePayload, type EventUpdatePayload } from "@/api";

/**
 * Hook for event detail
 */
export function useEventDetail(eventId: string | null) {
  return useQuery({
    queryKey: ["events", eventId],
    queryFn: () => eventApi.detail(eventId!),
    enabled: !!eventId,
    staleTime: 1000 * 60 * 1,
  });
}

/**
 * Hook for event mutations
 */
export function useEventMutations() {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (payload: EventCreatePayload) => eventApi.create(payload),
    onSuccess: (newEvent) => {
      // Invalidate calendar detail to refresh events list
      queryClient.invalidateQueries({
        queryKey: ["calendars", newEvent.calendarId],
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: EventUpdatePayload }) =>
      eventApi.update(id, payload),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ["events", updated.id] });
      queryClient.invalidateQueries({
        queryKey: ["calendars", updated.calendarId],
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => eventApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["calendars"] });
    },
  });

  return {
    createEvent: createMutation.mutateAsync,
    updateEvent: updateMutation.mutateAsync,
    deleteEvent: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
