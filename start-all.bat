@echo off
echo ===================================================
echo       ReWear - Community Clothing Exchange         
echo       Automated Setup and Start Script              
echo ===================================================
echo.

:: 1. Backend Setup & Start
echo [1/4] Setting up Backend...
cd backend
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate
echo Installing Python dependencies...
pip install -r requirements.txt > nul
echo Starting Backend Server in a new window...
start "ReWear Backend (FastAPI)" cmd /k "call venv\Scripts\activate && uvicorn main:app --reload --host 0.0.0.0 --port 8000"
cd ..

echo.
:: 2. Wait a moment for backend to initialize
echo [2/4] Waiting for Backend to initialize...
timeout /t 3 /nobreak > nul

echo.
:: 3. Frontend Setup & Start
echo [3/4] Setting up Frontend...
cd frontend
if not exist "node_modules\" (
    echo Installing NPM dependencies (this might take a moment)...
    npm install
)
echo Starting Frontend Server in the current window...
echo [4/4] Everything is running! Close this window to stop the frontend. (Close the other window to stop backend).
echo.
npm run dev
