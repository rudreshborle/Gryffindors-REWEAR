# ReWear Deployment Guide

Complete guide to deploy the ReWear platform to production.

---

## 🚀 Deployment Options

1. **Render** (Recommended - Free tier available)
2. **Railway** (Easy deployment)
3. **Vercel + Railway** (Frontend on Vercel, Backend on Railway)
4. **Netlify** (Recommended for Frontend)
5. **Traditional VPS** (DigitalOcean, AWS, etc.)

---

## Option 1: Render (Recommended)

### Why Render?
- Free tier available
- Easy deployment
- Automatic HTTPS
- PostgreSQL database included
- Good for both frontend and backend

### Backend Deployment on Render

#### 1. Prepare Backend for Production

Create `backend/render.yaml`:
```yaml
services:
  - type: web
    name: rewear-backend
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: SECRET_KEY
        generateValue: true
      - key: ALGORITHM
        value: HS256
      - key: ACCESS_TOKEN_EXPIRE_MINUTES
        value: 30
      - key: DATABASE_URL
        fromDatabase:
          name: rewear-db
          property: connectionString
```

#### 2. Update Backend for PostgreSQL (Optional)

If using PostgreSQL instead of SQLite:

Update `backend/database.py`:
```python
import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Use PostgreSQL in production, SQLite in development
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./app.db")

# Fix for Render's postgres:// URL
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

Add to `backend/requirements.txt`:
```
psycopg2-binary==2.9.9
```

#### 3. Deploy to Render

1. **Push to GitHub:**
   ```bash
   git add -A
   git commit -m "Prepare for Render deployment"
   git push origin main
   ```

2. **Create Render Account:**
   - Go to https://render.com
   - Sign up with GitHub

3. **Create PostgreSQL Database:**
   - Dashboard → New → PostgreSQL
   - Name: `rewear-db`
   - Free tier
   - Create Database

4. **Create Web Service:**
   - Dashboard → New → Web Service
   - Connect your GitHub repository
   - Name: `rewear-backend`
   - Environment: Python 3
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Add environment variables:
     - `SECRET_KEY`: (generate random string)
     - `ALGORITHM`: `HS256`
     - `ACCESS_TOKEN_EXPIRE_MINUTES`: `30`
     - `DATABASE_URL`: (link to PostgreSQL database)
   - Create Web Service

5. **Note Your Backend URL:**
   - Will be something like: `https://rewear-backend.onrender.com`

### Frontend Deployment on Render

#### 1. Prepare Frontend

Update `frontend/src/app/api/axios.ts`:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
```

Create `frontend/.env.production`:
```env
VITE_API_URL=https://rewear-backend.onrender.com
```

Create `frontend/render.yaml`:
```yaml
services:
  - type: web
    name: rewear-frontend
    env: node
    buildCommand: npm install && npm run build
    startCommand: npx serve -s dist -l $PORT
    envVars:
      - key: VITE_API_URL
        value: https://rewear-backend.onrender.com
```

Add to `frontend/package.json`:
```json
{
  "scripts": {
    "build": "vite build",
    "dev": "vite",
    "preview": "vite preview"
  },
  "dependencies": {
    "serve": "^14.2.1"
  }
}
```

#### 2. Deploy Frontend

1. **Push changes:**
   ```bash
   git add -A
   git commit -m "Configure frontend for production"
   git push origin main
   ```

2. **Create Web Service:**
   - Dashboard → New → Static Site
   - Connect repository
   - Name: `rewear-frontend`
   - Build Command: `cd frontend && npm install && npm run build`
   - Publish Directory: `frontend/dist`
   - Add environment variable:
     - `VITE_API_URL`: `https://rewear-backend.onrender.com`
   - Create Static Site

3. **Update Backend CORS:**

Update `backend/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://rewear-frontend.onrender.com",  # Your frontend URL
        "http://localhost:5173"  # For local development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Option 2: Railway

### Why Railway?
- Very easy deployment
- Free tier with $5 credit
- Automatic HTTPS
- Good for quick deployments

### Deploy to Railway

#### 1. Install Railway CLI

```bash
npm install -g @railway/cli
```

#### 2. Login to Railway

```bash
railway login
```

#### 3. Initialize Project

```bash
railway init
```

#### 4. Deploy Backend

```bash
cd backend
railway up
```

Set environment variables:
```bash
railway variables set SECRET_KEY=your-secret-key-here
railway variables set ALGORITHM=HS256
railway variables set ACCESS_TOKEN_EXPIRE_MINUTES=30
```

#### 5. Deploy Frontend

```bash
cd frontend
railway up
```

Set environment variable:
```bash
railway variables set VITE_API_URL=https://your-backend-url.railway.app
```

---

## Option 3: Vercel (Frontend) + Railway (Backend)

### Backend on Railway
Follow Railway steps above for backend.

### Frontend on Vercel

#### 1. Install Vercel CLI

```bash
npm install -g vercel
```

#### 2. Deploy Frontend

```bash
cd frontend
vercel
```

Follow prompts:
- Set up and deploy: Yes
- Which scope: Your account
- Link to existing project: No
- Project name: rewear-frontend
- Directory: ./
- Override settings: No

#### 3. Set Environment Variable

```bash
vercel env add VITE_API_URL production
# Enter your Railway backend URL
```

#### 4. Redeploy

```bash
vercel --prod
```

---

## Option 4: Netlify Deployment (Frontend)

### Why Netlify?
- Easiest deployment for React/Vite frontends
- Automatic deployments from GitHub
- Free tier available
- Built-in CDN

### Deploy to Netlify

#### 1. Configuration File
The repository already includes a `netlify.toml` file at the root:
```toml
[build]
  base = "frontend"
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### 2. Deploy via Web Interface
1. Push your code to GitHub.
2. Go to [Netlify](https://www.netlify.com/) and sign up/login.
3. Click **Add new site** -> **Import an existing project**.
4. Connect to GitHub and select your repository.
5. The build settings should automatically populate from `netlify.toml`.
6. Add environment variables by clicking **Show advanced** -> **New variable**:
   - `VITE_API_URL`: Your backend URL (e.g., `https://rewear-backend.onrender.com`)
7. Click **Deploy site**.

#### 3. Update Backend CORS
Ensure your newly generated Netlify URL is added to the CORS configuration in the backend:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://your-site-name.netlify.app",
        # ... other origins
    ],
...
```

---

## Option 5: Traditional VPS (DigitalOcean, AWS, etc.)

### 1. Setup Server

```bash
# SSH into your server
ssh root@your-server-ip

# Update system
apt update && apt upgrade -y

# Install dependencies
apt install -y python3 python3-pip nodejs npm nginx
```

### 2. Deploy Backend

```bash
# Clone repository
git clone https://github.com/your-username/rewear.git
cd rewear/backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Install gunicorn
pip install gunicorn

# Create systemd service
nano /etc/systemd/system/rewear-backend.service
```

Add to service file:
```ini
[Unit]
Description=ReWear Backend
After=network.target

[Service]
User=root
WorkingDirectory=/root/rewear/backend
Environment="PATH=/root/rewear/backend/venv/bin"
ExecStart=/root/rewear/backend/venv/bin/gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000

[Install]
WantedBy=multi-user.target
```

```bash
# Start service
systemctl daemon-reload
systemctl start rewear-backend
systemctl enable rewear-backend
```

### 3. Deploy Frontend

```bash
cd /root/rewear/frontend

# Install dependencies
npm install

# Build
npm run build

# Copy to nginx
cp -r dist/* /var/www/html/
```

### 4. Configure Nginx

```bash
nano /etc/nginx/sites-available/rewear
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        root /var/www/html;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
# Enable site
ln -s /etc/nginx/sites-available/rewear /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

### 5. Setup SSL with Let's Encrypt

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d your-domain.com
```

---

## Post-Deployment Checklist

### Security

- [ ] Change SECRET_KEY to a strong random value
- [ ] Update CORS origins to your production domains
- [ ] Enable HTTPS
- [ ] Set secure cookie flags
- [ ] Implement rate limiting
- [ ] Add security headers

### Database

- [ ] Backup database regularly
- [ ] Use PostgreSQL in production (not SQLite)
- [ ] Set up database migrations
- [ ] Monitor database performance

### Monitoring

- [ ] Set up error tracking (Sentry)
- [ ] Monitor server resources
- [ ] Set up uptime monitoring
- [ ] Configure logging

### Performance

- [ ] Enable gzip compression
- [ ] Set up CDN for static assets
- [ ] Optimize images
- [ ] Enable caching
- [ ] Monitor API response times

### Admin Setup

- [ ] Create first admin user
- [ ] Test admin dashboard
- [ ] Set up admin notifications

---

## Environment Variables

### Backend (.env)
```env
SECRET_KEY=your-super-secret-key-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
DATABASE_URL=postgresql://user:password@host:5432/dbname
```

### Frontend (.env.production)
```env
VITE_API_URL=https://your-backend-url.com
```

---

## Testing Deployment

### 1. Test Backend

```bash
curl https://your-backend-url.com/
# Should return: {"message": "ReWear API is running"}

curl https://your-backend-url.com/docs
# Should show API documentation
```

### 2. Test Frontend

- Visit your frontend URL
- Register a new account
- Login
- Upload an item
- Browse items
- Test swap/redeem

### 3. Test Admin

- Make user admin in database
- Login and access /admin
- Test all admin features

---

## Troubleshooting

### Backend Issues

**502 Bad Gateway:**
- Check if backend service is running
- Check backend logs
- Verify port configuration

**Database Connection Error:**
- Verify DATABASE_URL is correct
- Check database is running
- Verify network connectivity

**CORS Errors:**
- Update CORS origins in main.py
- Verify frontend URL is correct
- Check browser console

### Frontend Issues

**API Connection Failed:**
- Verify VITE_API_URL is correct
- Check backend is accessible
- Check CORS configuration

**Build Errors:**
- Clear node_modules and reinstall
- Check Node.js version
- Verify all dependencies

---

## Maintenance

### Update Application

```bash
# Pull latest changes
git pull origin main

# Backend
cd backend
source venv/bin/activate
pip install -r requirements.txt
systemctl restart rewear-backend

# Frontend
cd frontend
npm install
npm run build
cp -r dist/* /var/www/html/
```

### Backup Database

```bash
# SQLite
cp backend/app.db backend/app.db.backup

# PostgreSQL
pg_dump -U user dbname > backup.sql
```

### Monitor Logs

```bash
# Backend logs
journalctl -u rewear-backend -f

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

---

## Cost Estimates

### Free Tier Options
- **Render**: Free (with limitations)
- **Railway**: $5 credit/month
- **Vercel**: Free for frontend
- **Netlify**: Free for frontend

### Paid Options
- **DigitalOcean Droplet**: $6/month
- **AWS EC2**: $5-10/month
- **Heroku**: $7/month per dyno

---

## Recommended: Render Deployment

For the easiest deployment, I recommend using Render:

1. **Backend on Render** (Free tier)
2. **Frontend on Render** (Free tier)
3. **PostgreSQL on Render** (Free tier)

Total cost: **FREE** (with some limitations)

---

## Need Help?

If you encounter issues:
1. Check the troubleshooting section
2. Review deployment logs
3. Verify environment variables
4. Test locally first
5. Check CORS configuration

---

*Last Updated: 2026-02-21*
