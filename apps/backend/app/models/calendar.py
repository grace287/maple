from sqlalchemy import Column, String, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base


class Calendar(Base):
    __tablename__ = "calendars"

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    color = Column(String, nullable=False)
    isPublic = Column(Boolean, default=False)
    ownerId = Column(String, ForeignKey("users.id"), nullable=False)
    createdAt = Column(DateTime, default=datetime.utcnow)
    updatedAt = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    owner = relationship("User", back_populates="calendars", foreign_keys=[ownerId])
    members = relationship("CalendarMember", back_populates="calendar", cascade="all, delete-orphan")
    subscriptions = relationship("Subscription", back_populates="calendar", cascade="all, delete-orphan")
    events = relationship("Event", back_populates="calendar", cascade="all, delete-orphan")
