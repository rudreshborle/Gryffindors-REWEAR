# ReWear Backend API

FastAPI backend for the ReWear community clothing exchange platform.

## Features

- User authentication with JWT tokens
- Item listing and browsing
- Swap and redeem functionality
- SQLite database
- CORS enabled for frontend integration

## Setup

### Prerequisites

- Python 3.8+
- pip

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. The `.env` file is already configured with default values.

### Running the Server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user info (requires auth)

### Items
- `GET /items/items/` - List all items
- `GET /items/items/{id}` - Get item by ID
- `POST /items/items/` - Upload new item (requires auth)
- `PUT /items/items/{id}/availability` - Toggle item availability
- `POST /items/items/{id}/swap` - Create swap/redeem request

## Database

The application uses SQLite with the database file `app.db` created automatically on first run.

## Environment Variables

Configure in `.env`:
- `SECRET_KEY` - JWT secret key
- `ALGORITHM` - JWT algorithm (HS256)
- `ACCESS_TOKEN_EXPIRE_MINUTES` - Token expiration time
