from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine
from auth import routes as auth_routes  # 👈 import your auth routes

# Create all tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Allow CORS from any origin (for development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change this to your frontend domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_routes.router, prefix="/auth")

# Root route (optional)
@app.get("/")
def root():
    return {"message": "ReWear API is running"}
