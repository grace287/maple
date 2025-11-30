// hooks/useCalendars.ts
// Calendar hooks with React Query
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { calendarApi, type CalendarCreatePayload, type CalendarUpdatePayload } from "@/api";
import { useCalendarStore } from "@/store/calendarStore";
import { useEffect } from "react";

/**
 * Hook for fetching user's own calendars
 */
export function useMyCalendars() {
  const setMyCalendars = useCalendarStore((s) => s.setMyCalendars);

  const query = useQuery({
    queryKey: ["calendars", "mine"],
    queryFn: calendarApi.mine,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });

  useEffect(() => {
    if (query.data) {
      setMyCalendars(query.data);
    }
  }, [query.data]);

  return query;
}

/**
 * Hook for fetching subscribed calendars
 */
export function useSubscribedCalendars() {
  const setSubscribedCalendars = useCalendarStore((s) => s.setSubscribedCalendars);

  const query = useQuery({
    queryKey: ["calendars", "subscribed"],
    queryFn: calendarApi.subscribed,
    staleTime: 1000 * 60 * 2,
  });

  useEffect(() => {
    if (query.data) {
      setSubscribedCalendars(query.data);
    }
  }, [query.data]);

  return query;
}

/**
 * Hook for calendar detail
 */
export function useCalendarDetail(calendarId: string | null) {
  return useQuery({
    queryKey: ["calendars", calendarId],
    queryFn: () => calendarApi.detail(calendarId!),
    enabled: !!calendarId,
    staleTime: 1000 * 60 * 1,
  });
}

/**
 * Hook for calendar mutations (create, update, delete)
 */
export function useCalendarMutations() {
  const queryClient = useQueryClient();
  const { addCalendar, updateCalendar, removeCalendar } = useCalendarStore();

  const createMutation = useMutation({
    mutationFn: (payload: CalendarCreatePayload) => calendarApi.create(payload),
    onSuccess: (newCalendar) => {
      addCalendar(newCalendar);
      queryClient.invalidateQueries({ queryKey: ["calendars", "mine"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: CalendarUpdatePayload }) =>
      calendarApi.update(id, payload),
    onSuccess: (updated) => {
      updateCalendar(updated.id, updated);
      queryClient.invalidateQueries({ queryKey: ["calendars", updated.id] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => calendarApi.remove(id),
    onSuccess: (_, id) => {
      removeCalendar(id);
      queryClient.invalidateQueries({ queryKey: ["calendars", "mine"] });
    },
  });

  return {
    createCalendar: createMutation.mutateAsync,
    updateCalendar: updateMutation.mutateAsync,
    deleteCalendar: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
