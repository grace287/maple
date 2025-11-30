// services/index.ts
// Re-export all services for easy import
export { authService } from "./authService";
export { userService } from "./userService";
export { calendarService } from "./calendarService";
export { memberService } from "./memberService";
export { subscriptionService } from "./subscriptionService";
export { eventService } from "./eventService";
export { commentService } from "./commentService";
export { bookmarkService } from "./bookmarkService";

// Re-export types
export type { TokenVerifyResponse } from "./authService";
export type { User, UserUpdatePayload, UserPublic } from "./userService";
export type {
  Calendar,
  CalendarWithEvents,
  CalendarCreatePayload,
  CalendarUpdatePayload,
  CalendarSearchResult,
  EventSummary,
} from "./calendarService";
export type {
  CalendarRole,
  CalendarMember,
  CalendarMemberWithUser,
  MemberAddPayload,
} from "./memberService";
export type { SubscriptionStatus, Subscription } from "./subscriptionService";
export type {
  Event,
  EventCreatePayload,
  EventUpdatePayload,
  EventWithCalendar,
} from "./eventService";
export type {
  Comment,
  CommentWithUser,
  CommentCreatePayload,
} from "./commentService";
export type {
  Bookmark,
  BookmarkWithEvent,
  BookmarkStatus,
} from "./bookmarkService";
