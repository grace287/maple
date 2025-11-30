from sqlalchemy import Column, String, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base


class EventComment(Base):
    __tablename__ = "event_comments"

    id = Column(String, primary_key=True)
    content = Column(Text, nullable=False)
    eventId = Column(String, ForeignKey("events.id"), nullable=False)
    userId = Column(String, ForeignKey("users.id"), nullable=False)
    createdAt = Column(DateTime, default=datetime.utcnow)

    # Relationships
    event = relationship("Event", back_populates="comments")
    user = relationship("User", back_populates="comments")
