from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine
from auth import routes as auth_routes
from items import routes as item_routes
from admin import routes as admin_routes

# ✅ Create all tables
Base.metadata.create_all(bind=engine)

# ✅ Initialize FastAPI with metadata
app = FastAPI(
    title="ReWear API",
    description="Backend for Community Clothing Exchange Platform",
    version="1.0.0"
)

# ✅ Enable CORS (for development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ⚠️ In production, change this to your frontend's domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Register API routes
app.include_router(auth_routes.router, prefix="/auth", tags=["Auth"])
app.include_router(item_routes.router, prefix="/items", tags=["Items"])
app.include_router(admin_routes.router, tags=["Admin"])

# ✅ Root health check route
@app.get("/", tags=["Health"])
def root():
    return {"message": "ReWear API is running"}
