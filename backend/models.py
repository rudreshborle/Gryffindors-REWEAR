from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Text
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)  # Use this in production!
    is_admin = Column(Boolean, default=False)
    points = Column(Integer, default=0)

    # One-to-many relationship
    items = relationship("Item", back_populates="uploader")

class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(Text)
    category = Column(String)
    type = Column(String)
    size = Column(String)
    condition = Column(String)
    tags = Column(String)
    image_url = Column(String)
    available = Column(Boolean, default=True)

    uploader_id = Column(Integer, ForeignKey("users.id"))
    uploader = relationship("User", back_populates="items")
