from fastapi import APIRouter
from app.api.v1.endpoints import auth, users, calendars, subscriptions, events, bookmarks, ai, share

api_router = APIRouter()

# Auth
api_router.include_router(
    auth.router, 
    prefix="/auth", 
    tags=["Auth"]
)

# AI (Maple AI Assistant)
api_router.include_router(
    ai.router,
    prefix="/ai",
    tags=["AI"]
)

# Share (Calendar Sharing)
api_router.include_router(
    share.router,
    prefix="/share",
    tags=["Share"]
)

# Users
api_router.include_router(
    users.router, 
    prefix="/users", 
    tags=["Users"]
)

# Calendars (includes members endpoints)
api_router.include_router(
    calendars.router, 
    prefix="/calendars", 
    tags=["Calendars"]
)

# Subscriptions
api_router.include_router(
    subscriptions.router, 
    prefix="/subscriptions", 
    tags=["Subscriptions"]
)

# Events (includes comments endpoints)
api_router.include_router(
    events.router, 
    prefix="/events", 
    tags=["Events"]
)

# Bookmarks
api_router.include_router(
    bookmarks.router, 
    prefix="/bookmarks", 
    tags=["Bookmarks"]
)
