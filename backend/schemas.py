from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List

# 🔐 Auth-related schemas
class UserCreate(BaseModel):
    email: EmailStr
    username: str
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

# 📥 Item creation (used when uploading a new item)
class ItemCreate(BaseModel):
    title: str
    description: str
    category: str
    type: str
    size: str
    condition: str
    tags: Optional[List[str]] = None
    image_url: str

# 📤 Item response (sent to frontend)
class ItemResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    type: str
    size: str
    condition: str
    tags: Optional[List[str]] = None

    @field_validator('tags', mode='before')
    @classmethod
    def split_tags(cls, v):
        if isinstance(v, str):
            return [t.strip() for t in v.split(',') if t.strip()]
        return v
    image_url: str
    available: bool
    uploader_id: int

    class Config:
        from_attributes = True  # ✅ Pydantic v2 ORM compatibility

# 🔄 Swap request schema (used in swap API)
class SwapRequestSchema(BaseModel):
    user_id: int
    item_id: int
    type: str  # 'swap' or 'redeem'
