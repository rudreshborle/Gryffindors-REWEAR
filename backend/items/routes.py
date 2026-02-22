from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models, schemas
import os

from auth.dependencies import get_current_user
from models import User

router = APIRouter()

# ✅ List all items
@router.get("/items/", response_model=list[schemas.ItemResponse])
def list_items(db: Session = Depends(get_db)):
    return db.query(models.Item).all()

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
def create_swap_request(
    item_id: int, 
    req: schemas.SwapRequestSchema, 
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    item = db.query(models.Item).filter(models.Item.id == item_id).first()
    if not item or not item.available:
        raise HTTPException(status_code=400, detail="Item not available")
    
    # Check if user is trying to swap/redeem their own item
    if item.uploader_id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot swap/redeem your own item")
    
    # Handle redeem with points
    if req.type == "redeem":
        REDEEM_COST = int(os.getenv("REDEEM_COST", 50))  # Cost to redeem an item
        if current_user.points < REDEEM_COST:
            raise HTTPException(
                status_code=400, 
                detail=f"Insufficient points. You need {REDEEM_COST} points but have {current_user.points}"
            )
        
        # Deduct points from requester
        current_user.points -= REDEEM_COST
        
        # Award points to item owner
        item_owner = db.query(models.User).filter(models.User.id == item.uploader_id).first()
        if item_owner:
            item_owner.points += REDEEM_COST
        
        # Mark item as unavailable
        item.available = False
        
        db.commit()
        return {
            "message": "Item redeemed successfully",
            "points_remaining": current_user.points,
            "points_spent": REDEEM_COST
        }
    
    # Handle swap request (for now, just mark as unavailable)
    elif req.type == "swap":
        item.available = False
        db.commit()
        return {"message": "Swap request submitted successfully"}
    
    return {"message": f"{req.type.capitalize()} request submitted"}

# ✅ Upload new item
@router.post("/items/", response_model=schemas.ItemResponse)
def upload_item(
    item: schemas.ItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Create the item
    db_item = models.Item(
        title=item.title,
        description=item.description,
        category=item.category,
        type=item.type,
        size=item.size,
        condition=item.condition,
        tags=','.join(item.tags) if item.tags else None,  # Store as comma string
        image_url=item.image_url,
        available=True,
        uploader_id=current_user.id
    )
    db.add(db_item)
    
    # Award points for uploading
    UPLOAD_REWARD = int(os.getenv("UPLOAD_REWARD", 50))  # Points earned for uploading an item
    current_user.points += UPLOAD_REWARD
    
    db.commit()
    db.refresh(db_item)
    return db_item
