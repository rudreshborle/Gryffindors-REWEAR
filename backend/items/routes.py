from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models, schemas

from auth.dependencies import get_current_user
from models import User

router = APIRouter()

# ✅ Get item by ID (returns ItemResponse schema)
@router.get("/items/{item_id}", response_model=schemas.ItemResponse)
def get_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

# ✅ Toggle item availability
@router.put("/items/{item_id}/availability")
def toggle_availability(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    item.available = not item.available
    db.commit()
    return {"status": "updated", "available": item.available}

# ✅ Create swap or redeem request
@router.post("/items/{item_id}/swap")
def create_swap_request(item_id: int, req: schemas.SwapRequestSchema, db: Session = Depends(get_db)):
    item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if not item or not item.available:
        raise HTTPException(status_code=400, detail="Item not available")
    return {"message": f"{req.type.capitalize()} request submitted"}

# ✅ Upload new item
@router.post("/items/", response_model=schemas.ItemResponse)
def upload_item(
    item: schemas.ItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_item = models.Item(
        title=item.title,
        description=item.description,
        category=item.category,
        type=item.type,
        size=item.size,
        condition=item.condition,
        tags=item.tags,
        image_url=item.image_url,
        available=True,
        uploader_id=current_user.id
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item
