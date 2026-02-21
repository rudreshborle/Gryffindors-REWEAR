from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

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

# ✅ CORS Configuration
# Get allowed origins from environment or use defaults
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS if os.getenv("PRODUCTION") else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Register API routes
app.include_router(auth_routes.router, prefix="/auth", tags=["Auth"])
app.include_router(item_routes.router, prefix="/items", tags=["Items"])
app.include_router(admin_routes.router, tags=["Admin"])

# Root health check route (moved to /health)
@app.get("/health", tags=["Health"])
def health_check():
    return {"message": "ReWear API is running", "status": "healthy"}

from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

# Path to React build
frontend_path = os.path.join(os.path.dirname(__file__), "../frontend/dist")

if os.path.exists(frontend_path):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_path, "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_react_app(full_path: str):
        index_file = os.path.join(frontend_path, "index.html")
        if os.path.exists(index_file):
            return FileResponse(index_file)
