// ==============================================
// Maple Store Hooks - API Integration
// 웹 + 모바일에서 동일하게 사용 가능
// ==============================================
import {
  useAuthStore,
  useCalendarStore,
  useEventStore,
  useSubscriptionStore,
  useUIStore,
  resetAllStores,
} from '@maple/store';
import type {
  User,
  Calendar,
  CalendarEvent,
  Subscription,
} from '@maple/store';

// ==============================================
// Auth Actions Hook
// ==============================================
export function useAuthActions() {
  const { setTokens, setUser, setLoading, setError, logout } = useAuthStore();

  const login = async (
    provider: 'google' | 'kakao' | 'apple',
    authCode: string,
    apiCall: (provider: string, code: string) => Promise<{ access_token: string; refresh_token?: string; user: User }>
  ) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiCall(provider, authCode);
      setTokens(response.access_token, response.refresh_token);
      setUser(response.user);
      return response;
    } catch (error) {
      const message = error instanceof Error ? error.message : '로그인에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentUser = async (
    apiCall: () => Promise<User>
  ) => {
    try {
      setLoading(true);
      const user = await apiCall();
      setUser(user);
      return user;
    } catch (error) {
      logout();
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    resetAllStores();
  };

  return {
    login,
    fetchCurrentUser,
    logout: handleLogout,
    setLoading,
    setError,
  };
}

// ==============================================
// Calendar Actions Hook
// ==============================================
export function useCalendarActions() {
  const {
    setMyCalendars,
    setSubscribedCalendars,
    addMyCalendar,
    updateMyCalendar,
    removeMyCalendar,
    setLoading,
    setError,
  } = useCalendarStore();

  const fetchMyCalendars = async (
    apiCall: () => Promise<Calendar[]>
  ) => {
    try {
      setLoading(true);
      const calendars = await apiCall();
      setMyCalendars(calendars);
      return calendars;
    } catch (error) {
      const message = error instanceof Error ? error.message : '캘린더를 불러오지 못했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchSubscribedCalendars = async (
    apiCall: () => Promise<Calendar[]>
  ) => {
    try {
      setLoading(true);
      const calendars = await apiCall();
      setSubscribedCalendars(calendars);
      return calendars;
    } catch (error) {
      const message = error instanceof Error ? error.message : '구독 캘린더를 불러오지 못했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createCalendar = async <T extends Omit<Calendar, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>>(
    data: T,
    apiCall: (data: T) => Promise<Calendar>
  ) => {
    try {
      setLoading(true);
      const calendar = await apiCall(data);
      addMyCalendar(calendar);
      return calendar;
    } catch (error) {
      const message = error instanceof Error ? error.message : '캘린더 생성에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const editCalendar = async (
    id: string,
    updates: Partial<Calendar>,
    apiCall: (id: string, updates: Partial<Calendar>) => Promise<Calendar>
  ) => {
    try {
      setLoading(true);
      const updated = await apiCall(id, updates);
      updateMyCalendar(id, updated);
      return updated;
    } catch (error) {
      const message = error instanceof Error ? error.message : '캘린더 수정에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteCalendar = async (
    id: string,
    apiCall: (id: string) => Promise<void>
  ) => {
    try {
      setLoading(true);
      await apiCall(id);
      removeMyCalendar(id);
    } catch (error) {
      const message = error instanceof Error ? error.message : '캘린더 삭제에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchMyCalendars,
    fetchSubscribedCalendars,
    createCalendar,
    editCalendar,
    deleteCalendar,
  };
}

// ==============================================
// Event Actions Hook
// ==============================================
export function useEventActions() {
  const {
    setEvents,
    addEvent,
    updateEvent,
    removeEvent,
    selectEvent,
    setComments,
    addComment,
    setLoading,
    setError,
  } = useEventStore();

  const fetchEvents = async (
    calendarIds: string[],
    startDate: string,
    endDate: string,
    apiCall: (params: { calendarIds: string[]; startDate: string; endDate: string }) => Promise<CalendarEvent[]>
  ) => {
    try {
      setLoading(true);
      const events = await apiCall({ calendarIds, startDate, endDate });
      setEvents(events);
      return events;
    } catch (error) {
      const message = error instanceof Error ? error.message : '일정을 불러오지 못했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchEventDetail = async (
    id: string,
    apiCall: (id: string) => Promise<CalendarEvent>
  ) => {
    try {
      setLoading(true);
      const event = await apiCall(id);
      selectEvent(event);
      return event;
    } catch (error) {
      const message = error instanceof Error ? error.message : '일정을 불러오지 못했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createEvent = async <T extends Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>>(
    data: T,
    apiCall: (data: T) => Promise<CalendarEvent>
  ) => {
    try {
      setLoading(true);
      const event = await apiCall(data);
      addEvent(event);
      return event;
    } catch (error) {
      const message = error instanceof Error ? error.message : '일정 생성에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const editEvent = async (
    id: string,
    updates: Partial<CalendarEvent>,
    apiCall: (id: string, updates: Partial<CalendarEvent>) => Promise<CalendarEvent>
  ) => {
    try {
      setLoading(true);
      const updated = await apiCall(id, updates);
      updateEvent(id, updated);
      return updated;
    } catch (error) {
      const message = error instanceof Error ? error.message : '일정 수정에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteEvent = async (
    id: string,
    apiCall: (id: string) => Promise<void>
  ) => {
    try {
      setLoading(true);
      await apiCall(id);
      removeEvent(id);
    } catch (error) {
      const message = error instanceof Error ? error.message : '일정 삭제에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchEventComments = async (
    eventId: string,
    apiCall: (eventId: string) => Promise<Comment[]>
  ) => {
    try {
      const comments = await apiCall(eventId);
      setComments(comments);
      return comments;
    } catch (error) {
      console.error('Failed to fetch comments:', error);
      return [];
    }
  };

  const postComment = async (
    eventId: string,
    content: string,
    apiCall: (eventId: string, content: string) => Promise<Comment>
  ) => {
    try {
      const comment = await apiCall(eventId, content);
      addComment(comment);
      return comment;
    } catch (error) {
      const message = error instanceof Error ? error.message : '댓글 작성에 실패했습니다';
      setError(message);
      throw error;
    }
  };

  return {
    fetchEvents,
    fetchEventDetail,
    createEvent,
    editEvent,
    deleteEvent,
    fetchEventComments,
    postComment,
    selectEvent,
  };
}

// ==============================================
// Subscription Actions Hook
// ==============================================
export function useSubscriptionActions() {
  const { addSubscription, removeSubscription, setLoading, setError } =
    useSubscriptionStore();
  const { fetchSubscribedCalendars } = useCalendarActions();

  const subscribe = async (
    calendarId: string,
    apiCall: (calendarId: string) => Promise<Subscription>,
    fetchCalendarsApiCall: () => Promise<Calendar[]>
  ) => {
    try {
      setLoading(true);
      const subscription = await apiCall(calendarId);
      addSubscription(subscription);
      // 구독 캘린더 목록 새로고침
      await fetchSubscribedCalendars(fetchCalendarsApiCall);
      return subscription;
    } catch (error) {
      const message = error instanceof Error ? error.message : '구독에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const unsubscribe = async (
    calendarId: string,
    apiCall: (calendarId: string) => Promise<void>,
    fetchCalendarsApiCall: () => Promise<Calendar[]>
  ) => {
    try {
      setLoading(true);
      await apiCall(calendarId);
      removeSubscription(calendarId);
      // 구독 캘린더 목록 새로고침
      await fetchSubscribedCalendars(fetchCalendarsApiCall);
    } catch (error) {
      const message = error instanceof Error ? error.message : '구독 취소에 실패했습니다';
      setError(message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    subscribe,
    unsubscribe,
  };
}

// ==============================================
// UI Actions Hook (편의용)
// ==============================================
export function useUIActions() {
  const {
    toggleSidebar,
    setSidebarOpen,
    openModal,
    closeModal,
    setView,
    setSelectedDate,
    goToToday,
    goToPrevMonth,
    goToNextMonth,
    setTheme,
  } = useUIStore();

  return {
    toggleSidebar,
    setSidebarOpen,
    openModal,
    closeModal,
    setView,
    setSelectedDate,
    goToToday,
    goToPrevMonth,
    goToNextMonth,
    setTheme,
  };
}

// Comment type for internal use
interface Comment {
  id: string;
  eventId: string;
  userId: string;
  content: string;
  likes: number;
  createdAt: string;
}
