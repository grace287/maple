from sqlalchemy import Column, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base


class Subscription(Base):
    __tablename__ = "subscriptions"

    id = Column(String, primary_key=True)
    userId = Column(String, ForeignKey("users.id"), nullable=False)
    calendarId = Column(String, ForeignKey("calendars.id"), nullable=False)
    createdAt = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="subscriptions")
    calendar = relationship("Calendar", back_populates="subscriptions")
