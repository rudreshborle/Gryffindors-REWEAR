#!/bin/bash

# Set environment variables
export SECRET_KEY="your-super-secret-key-for-jwt-tokens-make-it-long-and-random"
export ALGORITHM="HS256"
export ACCESS_TOKEN_EXPIRE_MINUTES="30"
export DATABASE_URL="sqlite:///./app.db"

# Activate virtual environment
source venv/bin/activate

# Start the server
uvicorn main:app --host 0.0.0.0 --port 8000 --reload 