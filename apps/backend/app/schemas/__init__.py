# app/schemas/__init__.py
"""
Maple Pydantic Schemas
모든 스키마를 여기서 export
"""

from .user import (
    UserBase,
    UserCreate,
    UserUpdate,
    UserResponse,
    UserPublic,
)

from .member import (
    CalendarRole,
    MemberAddRequest,
    MemberResponse,
    MemberWithUser,
)

from .calendar import (
    CalendarBase,
    CalendarCreate,
    CalendarUpdate,
    CalendarResponse,
    CalendarWithEvents,
    CalendarSearchResult,
    CalendarMemberCreate,
    CalendarMemberResponse,
    CalendarMemberWithUser,
)

from .subscription import (
    SubscriptionCreate,
    SubscriptionResponse,
    SubscriptionStatus,
)

from .event import (
    EventBase,
    EventCreate,
    EventUpdate,
    EventResponse,
    EventSummary,
    EventWithCalendar,
)

from .comment import (
    CommentCreate,
    CommentResponse,
    CommentWithUser,
)

from .bookmark import (
    BookmarkResponse,
    BookmarkWithEvent,
    BookmarkStatus,
)

from .auth import (
    TokenVerifyRequest,
    TokenVerifyResponse,
    MessageResponse,
    ErrorResponse,
)

__all__ = [
    # User
    "UserBase",
    "UserCreate",
    "UserUpdate",
    "UserResponse",
    "UserPublic",
    # Member
    "CalendarRole",
    "MemberAddRequest",
    "MemberResponse",
    "MemberWithUser",
    # Calendar
    "CalendarBase",
    "CalendarCreate",
    "CalendarUpdate",
    "CalendarResponse",
    "CalendarWithEvents",
    "CalendarSearchResult",
    "CalendarMemberCreate",
    "CalendarMemberResponse",
    "CalendarMemberWithUser",
    # Subscription
    "SubscriptionCreate",
    "SubscriptionResponse",
    "SubscriptionStatus",
    # Event
    "EventBase",
    "EventCreate",
    "EventUpdate",
    "EventResponse",
    "EventSummary",
    "EventWithCalendar",
    # Comment
    "CommentCreate",
    "CommentResponse",
    "CommentWithUser",
    # Bookmark
    "BookmarkResponse",
    "BookmarkWithEvent",
    "BookmarkStatus",
    # Auth
    "TokenVerifyRequest",
    "TokenVerifyResponse",
    "MessageResponse",
    "ErrorResponse",
]
