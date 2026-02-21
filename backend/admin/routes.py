from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from database import get_db
from models import User, Item
from auth.dependencies import get_current_user

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)

def require_admin(current_user: User = Depends(get_current_user)):
    """Dependency to ensure user is an admin"""
    if not current_user.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )
    return current_user

# ===== DASHBOARD STATS =====

@router.get("/stats")
def get_admin_stats(
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """Get platform statistics for admin dashboard"""
    
    # User stats
    total_users = db.query(func.count(User.id)).scalar()
    admin_users = db.query(func.count(User.id)).filter(User.is_admin == True).scalar()
    total_points = db.query(func.sum(User.points)).scalar() or 0
    
    # Item stats
    total_items = db.query(func.count(Item.id)).scalar()
    available_items = db.query(func.count(Item.id)).filter(Item.available == True).scalar()
    unavailable_items = total_items - available_items
    
    # Top users by points
    top_users = db.query(User).order_by(User.points.desc()).limit(5).all()
    
    # Recent items
    recent_items = db.query(Item).order_by(Item.id.desc()).limit(5).all()
    
    return {
        "users": {
            "total": total_users,
            "admins": admin_users,
            "regular": total_users - admin_users,
            "total_points": total_points
        },
        "items": {
            "total": total_items,
            "available": available_items,
            "unavailable": unavailable_items
        },
        "top_users": [
            {
                "id": u.id,
                "username": u.username,
                "email": u.email,
                "points": u.points,
                "is_admin": u.is_admin
            }
            for u in top_users
        ],
        "recent_items": [
            {
                "id": i.id,
                "title": i.title,
                "category": i.category,
                "available": i.available,
                "uploader_id": i.uploader_id
            }
            for i in recent_items
        ]
    }

# ===== USER MANAGEMENT =====

@router.get("/users")
def list_all_users(
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """List all users with pagination"""
    users = db.query(User).offset(skip).limit(limit).all()
    total = db.query(func.count(User.id)).scalar()
    
    return {
        "total": total,
        "users": [
            {
                "id": u.id,
                "username": u.username,
                "email": u.email,
                "points": u.points,
                "is_admin": u.is_admin,
                "items_count": len(u.items)
            }
            for u in users
        ]
    }

@router.get("/users/{user_id}")
def get_user_details(
    user_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """Get detailed information about a specific user"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "points": user.points,
        "is_admin": user.is_admin,
        "items": [
            {
                "id": i.id,
                "title": i.title,
                "category": i.category,
                "available": i.available
            }
            for i in user.items
        ]
    }

@router.put("/users/{user_id}/admin")
def toggle_admin_status(
    user_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """Toggle admin status for a user"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Prevent removing admin from self
    if user.id == admin.id:
        raise HTTPException(
            status_code=400,
            detail="Cannot modify your own admin status"
        )
    
    user.is_admin = not user.is_admin
    db.commit()
    
    return {
        "message": f"User {'promoted to' if user.is_admin else 'demoted from'} admin",
        "user_id": user.id,
        "is_admin": user.is_admin
    }

@router.put("/users/{user_id}/points")
def adjust_user_points(
    user_id: int,
    points: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """Adjust a user's points (add or subtract)"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    old_points = user.points
    user.points = max(0, user.points + points)  # Ensure points don't go negative
    db.commit()
    
    return {
        "message": "Points adjusted successfully",
        "user_id": user.id,
        "old_points": old_points,
        "new_points": user.points,
        "adjustment": points
    }

@router.delete("/users/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """Delete a user and all their items"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Prevent deleting self
    if user.id == admin.id:
        raise HTTPException(
            status_code=400,
            detail="Cannot delete your own account"
        )
    
    # Delete user's items first
    db.query(Item).filter(Item.uploader_id == user_id).delete()
    
    # Delete user
    db.delete(user)
    db.commit()
    
    return {"message": "User and their items deleted successfully"}

# ===== ITEM MANAGEMENT =====

@router.get("/items")
def list_all_items(
    skip: int = 0,
    limit: int = 50,
    available: bool = None,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """List all items with optional filtering"""
    query = db.query(Item)
    
    if available is not None:
        query = query.filter(Item.available == available)
    
    items = query.offset(skip).limit(limit).all()
    total = query.count()
    
    return {
        "total": total,
        "items": [
            {
                "id": i.id,
                "title": i.title,
                "description": i.description,
                "category": i.category,
                "type": i.type,
                "size": i.size,
                "condition": i.condition,
                "available": i.available,
                "uploader_id": i.uploader_id,
                "uploader_username": i.uploader.username if i.uploader else None
            }
            for i in items
        ]
    }

@router.delete("/items/{item_id}")
def delete_item(
    item_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """Delete an item"""
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    db.delete(item)
    db.commit()
    
    return {"message": "Item deleted successfully"}

@router.put("/items/{item_id}/availability")
def toggle_item_availability(
    item_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    """Toggle item availability"""
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    item.available = not item.available
    db.commit()
    
    return {
        "message": "Item availability updated",
        "item_id": item.id,
        "available": item.available
    }
