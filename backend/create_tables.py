# create_test_data.py
from database import SessionLocal
from models import Item

db = SessionLocal()

new_item = Item(
    title="Test Jacket",
    description="A stylish warm jacket",
    category="Clothing",
    type="Jacket",
    size="M",
    condition="Like New",
    tags="winter,stylish",
    image_url="https://via.placeholder.com/400",
    available=True,
    uploader_id=1
)

db.add(new_item)
db.commit()
db.close()

print("✅ Dummy item inserted.")
