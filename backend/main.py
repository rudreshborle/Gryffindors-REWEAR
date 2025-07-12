from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine
from auth import routes as auth_routes
from items import routes as item_routes

# Create all tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ReWear API",
    description="Backend for Community Clothing Exchange Platform",
    version="1.0.0"
)

# Allow CORS from any origin (for development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ⚠️ Update this to your frontend domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(auth_routes.router, prefix="/auth", tags=["Auth"])
app.include_router(item_routes.router, prefix="/items", tags=["Items"])

# Root health check
@app.get("/", tags=["Health"])
def root():
    return {"message": "ReWear API is running"}
