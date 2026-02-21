@echo off
echo Setting up ReWear Backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
echo.
echo Backend setup complete!
echo Run 'start-backend.bat' to start the server.
pause
