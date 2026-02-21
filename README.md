# ReWear – Community Clothing Exchange

A sustainable fashion platform that enables users to swap, redeem, and exchange clothing items within a community. Built with FastAPI (backend) and React + TypeScript (frontend).

## 👥 Team Gryffindors

- Rudresh Nandkishor Borle – borlerudresh1911@gmail.com  
- Sujal Vinaykumar Kamate – sujalvkamate@gmail.com  
- Ritesh Mahesh Bhole – riteshbhole.045@gmail.com  
- Tanisha Rajesh Mane – manetanisha06@gmail.com

---

## 🎯 Problem Statement

Build a web-based platform that allows users to exchange unused clothes via direct swaps or a points-based system, encouraging sustainable fashion and reducing textile waste.

---

## ✨ Features

### User Features
- 🔐 User authentication (register/login with JWT)
- 👕 Browse clothing items with advanced filtering
- 🔍 Search by title, description, and tags
- 📤 Upload and list clothing items
- 🔄 Request swaps with other users
- 💰 Points-based redemption system (earn 50 points per upload, spend 50 to redeem)
- 👤 User dashboard with stats and items
- 📊 Profile page with activity tracking

### Admin Features
- 🛡️ Comprehensive admin dashboard
- 📊 Platform statistics (users, items, points economy)
- 👥 User management (promote, adjust points, delete)
- 📦 Item moderation (delete, toggle availability)
- 🏆 Top users and recent activity tracking

### Technical Features
- RESTful API with FastAPI
- JWT-based authentication
- SQLite database with SQLAlchemy ORM
- React with TypeScript
- Responsive UI with Tailwind CSS
- Modern component library (shadcn/ui)

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 18+
- npm or pnpm

### Unified Setup & Start (Recommended)

The easiest way to run the whole project is using the unified start script. It will automatically set up virtual environments, install dependencies, and start both the FastAPI backend and React frontend.

**Windows:**
```cmd
start-all.bat
```

**Mac/Linux:**
```bash
chmod +x start-all.sh
./start-all.sh
```

**What it does:**
1. Creates a Python virtual environment (`backend/venv`)
2. Installs Python dependencies
3. Starts FastAPI on `http://localhost:8000`
4. Installs Node modules (`frontend/node_modules`)
5. Starts React Frontend on `http://localhost:5173`

---

### Manual Setup (Alternative)

If you prefer to start them separately:

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create and activate virtual environment:
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start the server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

---

## 📖 Usage

### Getting Started

1. **Register**: Create a new account at `/register`
2. **Login**: Sign in at `/login`
3. **Browse**: View available items at `/browse`
4. **Upload**: List your items at `/upload` (earn 50 points!)
5. **Dashboard**: Track your items and points at `/dashboard`
6. **Swap/Redeem**: Click on items to request swaps or redeem with points

### Points System

**Earning Points:**
- Upload an item: +50 points
- Someone redeems your item: +50 points

**Spending Points:**
- Redeem an item: -50 points
- Swap requests: Free

**Rules:**
- Starting balance: 0 points
- Cannot redeem your own items
- Need 50 points to redeem items
- Points cannot go negative

### Admin Dashboard

**Creating First Admin:**
```bash
cd backend
sqlite3 app.db
```
```sql
UPDATE users SET is_admin = 1 WHERE email = 'your@email.com';
.exit
```

**Access:** `/admin` (admin users only)

**Features:**
- View platform statistics
- Manage users (promote, adjust points, delete)
- Moderate items (delete, toggle availability)
- Monitor top users and recent activity

---

## 🏗️ Project Structure

```
rewear/
├── backend/              # FastAPI backend
│   ├── auth/            # Authentication module
│   │   ├── routes.py    # Auth endpoints
│   │   └── dependencies.py
│   ├── items/           # Items module
│   │   └── routes.py    # Item endpoints
│   ├── admin/           # Admin module
│   │   └── routes.py    # Admin endpoints
│   ├── utils/           # Utilities
│   │   └── jwt_handler.py
│   ├── main.py          # FastAPI app
│   ├── models.py        # Database models
│   ├── schemas.py       # Pydantic schemas
│   ├── database.py      # DB configuration
│   └── requirements.txt
│
├── frontend/            # React frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/           # API client
│   │   │   ├── components/    # React components
│   │   │   ├── context/       # Auth context
│   │   │   ├── pages/         # Page components
│   │   │   └── App.tsx
│   │   └── styles/
│   └── package.json
│
├── setup-backend.bat/sh      # Backend setup scripts
├── setup-frontend.bat/sh     # Frontend setup scripts
├── start-backend.bat/sh      # Backend start scripts
├── start-frontend.bat/sh     # Frontend start scripts
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and receive JWT token
- `GET /auth/me` - Get current user info (protected)

### Items
- `GET /items/items/` - List all items
- `GET /items/items/{id}` - Get item details
- `POST /items/items/` - Upload new item (protected)
- `POST /items/items/{id}/swap` - Request swap/redeem (protected)
- `PUT /items/items/{id}/availability` - Toggle availability

### Admin (Protected)
- `GET /admin/stats` - Platform statistics
- `GET /admin/users` - List all users
- `PUT /admin/users/{id}/admin` - Toggle admin status
- `PUT /admin/users/{id}/points` - Adjust user points
- `DELETE /admin/users/{id}` - Delete user
- `GET /admin/items` - List all items
- `DELETE /admin/items/{id}` - Delete item
- `PUT /admin/items/{id}/availability` - Toggle item availability

**API Documentation:** http://localhost:8000/docs

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username VARCHAR UNIQUE NOT NULL,
    email VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE,
    points INTEGER DEFAULT 0
);
```

### Items Table
```sql
CREATE TABLE items (
    id INTEGER PRIMARY KEY,
    title VARCHAR NOT NULL,
    description TEXT,
    category VARCHAR,
    type VARCHAR,
    size VARCHAR,
    condition VARCHAR,
    tags VARCHAR,
    image_url VARCHAR,
    available BOOLEAN DEFAULT TRUE,
    uploader_id INTEGER,
    FOREIGN KEY (uploader_id) REFERENCES users(id)
);
```

---

## 🛠️ Technologies Used

### Backend
- **FastAPI** 0.115.0 - Modern Python web framework
- **SQLAlchemy** 2.0.36 - SQL toolkit and ORM
- **SQLite** - Database
- **Pydantic** 2.9.2 - Data validation
- **python-jose** 3.3.0 - JWT implementation
- **Passlib** 1.7.4 - Password hashing
- **Uvicorn** 0.32.0 - ASGI server

### Frontend
- **React** 18.3.1 - UI library
- **TypeScript** - Type safety
- **React Router** 7.13.0 - Routing
- **Axios** 1.13.5 - HTTP client
- **Tailwind CSS** 4.1.12 - Styling
- **shadcn/ui** - Component library
- **Lucide React** 0.487.0 - Icons
- **Sonner** 2.0.3 - Toast notifications
- **Vite** 6.3.5 - Build tool

---

## 🧪 Testing

### Verify Setup
```bash
python verify-setup.py
```

### Test API
Visit http://localhost:8000/docs for interactive API documentation

### Test Frontend
1. Start both servers
2. Visit http://localhost:5173
3. Register a new account
4. Login and explore features

### Test Points System
1. Register and login (0 points)
2. Upload an item (50 points)
3. Have another user redeem your item (100 points)
4. Redeem another user's item (50 points)

### Test Admin Dashboard
1. Make user admin: `UPDATE users SET is_admin = 1 WHERE email = 'your@email.com';`
2. Logout and login again
3. Access `/admin` route
4. Test user and item management

---

## 🔒 Security

- Password hashing with bcrypt
- JWT token-based authentication
- Token expiration (30 minutes default)
- Protected routes requiring authentication
- CORS configuration
- SQL injection prevention (SQLAlchemy ORM)
- Input validation (Pydantic schemas)
- Admin-only access control

---

## 🌐 URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs (Swagger)**: http://localhost:8000/docs
- **API Docs (ReDoc)**: http://localhost:8000/redoc

---

## 📝 Environment Variables

### Backend (.env)
```env
SECRET_KEY=super-secret-hackathon-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

**For production**: Change `SECRET_KEY` to a secure random string

### Frontend
Update API base URL in `frontend/src/app/api/axios.ts` if needed:
```typescript
const API_BASE_URL = 'http://localhost:8000';
```

---

## 🚢 Deployment

### Backend
```bash
# Install production dependencies
pip install gunicorn

# Run with gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Frontend
```bash
# Build for production
npm run build

# Serve the dist folder with any static file server
```

**Important for production:**
- Update CORS settings in `backend/main.py`
- Use environment variables for sensitive data
- Enable HTTPS
- Use a production database (PostgreSQL, MySQL)
- Implement rate limiting
- Add monitoring and logging

---

## 🚢 Deployment

### Deploying Frontend to Netlify

Netlify is the recommended way to deploy the frontend. We have included a `netlify.toml` file to make deployment seamless.

1. Create an account on [Netlify](https://www.netlify.com/)
2. Connect your GitHub repository
3. The build settings will be automatically picked up from `netlify.toml`:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

### Deploying Backend to Cloud

**Render (Recommended):**
1. Push to GitHub
2. Go to [Render](https://render.com)
3. New → Blueprint
4. Connect repository
5. Auto-deploys from `render.yaml`

**Railway:**
```bash
npm install -g @railway/cli
railway login
cd backend && railway up
```

**See [DEPLOYMENT.md](DEPLOYMENT.md) for complete guide**

---

## 🐛 Troubleshooting

### Backend Issues

**Port 8000 already in use:**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

**Module not found:**
```bash
pip install -r requirements.txt
```

**Database errors:**
```bash
# Delete and recreate database
rm backend/app.db
# Restart backend server
```

### Frontend Issues

**npm install fails:**
```bash
npm cache clean --force
npm install
```

**API connection errors:**
- Verify backend is running on port 8000
- Check `frontend/src/app/api/axios.ts` for correct API URL
- Check browser console for CORS errors

### Points Not Updating

**Solution:**
- Logout and login again to refresh session
- Check backend logs for errors
- Verify database: `sqlite3 backend/app.db "SELECT * FROM users;"`

### Admin Access Issues

**Solution:**
- Verify `is_admin = 1` in database
- Logout and login to refresh token
- Check browser console for errors

---

## 📊 Features Checklist

- [x] User authentication (register/login)
- [x] JWT token management
- [x] Browse items with filtering
- [x] Search functionality
- [x] Upload items
- [x] Item detail pages
- [x] Swap requests
- [x] Points-based redemption
- [x] User dashboard
- [x] User profile
- [x] Admin dashboard
- [x] User management
- [x] Item moderation
- [x] Platform statistics
- [x] Responsive design
- [x] Error handling
- [x] Loading states
- [x] Toast notifications

---

## 🔮 Future Enhancements

- [ ] Real-time notifications
- [ ] Image upload with cloud storage
- [ ] Advanced search with Elasticsearch
- [ ] User ratings and reviews
- [ ] Chat system for negotiations
- [ ] Email notifications
- [ ] Social media integration
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard
- [ ] Automated moderation
- [ ] Multi-language support
- [ ] Payment integration

---

## 📄 License

See LICENSE file for details.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- Review API documentation at http://localhost:8000/docs
- Check browser console for frontend errors
- Check terminal output for backend errors

---

## 🎉 Acknowledgments

- FastAPI for the excellent web framework
- React team for the UI library
- shadcn/ui for beautiful components
- Tailwind CSS for styling utilities
- All open-source contributors

---

**The ReWear platform is ready to help reduce textile waste and promote sustainable fashion! 🌿👕**

*Last Updated: 2026-02-21*
