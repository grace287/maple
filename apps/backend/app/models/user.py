from sqlalchemy import Column, String, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True)
    email = Column(String, unique=True, nullable=False, index=True)
    nickname = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=True)
    birthday = Column(DateTime, nullable=True)
    avatarUrl = Column(String, nullable=True)
    createdAt = Column(DateTime, default=datetime.utcnow)
    updatedAt = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    calendars = relationship("Calendar", back_populates="owner", foreign_keys="Calendar.ownerId")
    memberships = relationship("CalendarMember", back_populates="user")
    subscriptions = relationship("Subscription", back_populates="user")
    comments = relationship("EventComment", back_populates="user")
    bookmarks = relationship("Bookmark", back_populates="user")
