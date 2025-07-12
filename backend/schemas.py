from pydantic import BaseModel
from typing import Optional

class ItemResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    type: str
    size: str
    condition: str
    tags: Optional[str]
    image_url: str
    available: bool
    uploader_id: int

    class Config:
        orm_mode = True

class SwapRequestSchema(BaseModel):
    user_id: int
    item_id: int
    type: str  # 'swap' or 'redeem'