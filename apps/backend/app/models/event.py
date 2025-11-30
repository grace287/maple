from sqlalchemy import Column, String, DateTime, Boolean, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base


class Event(Base):
    __tablename__ = "events"

    id = Column(String, primary_key=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    startAt = Column(DateTime, nullable=False)
    endAt = Column(DateTime, nullable=False)
    isPublic = Column(Boolean, default=True)
    calendarId = Column(String, ForeignKey("calendars.id"), nullable=False)
    createdAt = Column(DateTime, default=datetime.utcnow)
    updatedAt = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    calendar = relationship("Calendar", back_populates="events")
    comments = relationship("EventComment", back_populates="event", cascade="all, delete-orphan")
    bookmarks = relationship("Bookmark", back_populates="event", cascade="all, delete-orphan")
