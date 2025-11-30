// ==============================================
// Maple Store Types
// ==============================================

// User & Auth
export interface User {
  id: string;
  email: string;
  nickname: string;
  displayName?: string;
  avatarUrl?: string;
  provider?: 'google' | 'kakao' | 'apple' | 'email';
  createdAt?: string;
}

// Calendar
export interface Calendar {
  id: string;
  name: string;
  description?: string;
  color: string;
  isPublic: boolean;
  ownerId: string;
  subscriberCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

// Event
export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  calendarId: string;
  startAt: string;
  endAt: string;
  isAllDay: boolean;
  location?: string;
  isPublic: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Subscription
export interface Subscription {
  id: string;
  userId: string;
  calendarId: string;
  notifyEnabled: boolean;
  createdAt?: string;
}

// Comment
export interface Comment {
  id: string;
  eventId: string;
  userId: string;
  content: string;
  likes: number;
  createdAt: string;
  user?: Pick<User, 'id' | 'nickname' | 'avatarUrl'>;
}

// API Response Types
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: Record<string, string[]>;
}

// Calendar Color Options
export type CalendarColor =
  | 'red'
  | 'orange'
  | 'amber'
  | 'yellow'
  | 'lime'
  | 'green'
  | 'teal'
  | 'cyan'
  | 'sky'
  | 'blue'
  | 'indigo'
  | 'violet'
  | 'purple'
  | 'pink'
  | 'rose';
