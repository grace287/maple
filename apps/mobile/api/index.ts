// api/index.ts
// Re-export all APIs
export { default as api } from "./client";
export { authApi } from "./auth";
export { userApi } from "./user";
export { calendarApi } from "./calendar";
export { eventApi } from "./event";
export { subscriptionApi } from "./subscription";
export { commentApi } from "./comment";
export { bookmarkApi } from "./bookmark";
export { memberApi } from "./member";

// Re-export types
export type { TokenVerifyResponse } from "./auth";
export type { User, UserUpdatePayload, UserPublic } from "./user";
export type {
  Calendar,
  CalendarWithEvents,
  CalendarCreatePayload,
  CalendarUpdatePayload,
  EventSummary,
} from "./calendar";
export type { Event, EventCreatePayload, EventUpdatePayload } from "./event";
export type { SubscriptionStatus } from "./subscription";
export type { Comment, CommentWithUser } from "./comment";
export type { Bookmark, BookmarkWithEvent, BookmarkStatus } from "./bookmark";
export type {
  CalendarRole,
  CalendarMember,
  CalendarMemberWithUser,
  MemberAddPayload,
} from "./member";
