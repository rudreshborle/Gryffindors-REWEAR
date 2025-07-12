from fastapi import FastAPI
from items import routes as item_routes
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(item_routes.router, tags=["Items"])

@app.get("/")
def read_root():
    return {"message": "Backend is running"}