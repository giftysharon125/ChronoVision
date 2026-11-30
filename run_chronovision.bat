@echo off
echo ========================================================
echo   ChronoVision - AI Multi-Camera Forensic Timeline
echo ========================================================
echo.
echo Starting FastAPI Backend (Port 8000)...
start "ChronoVision Backend" cmd /k "python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload"

echo Starting React Vite Frontend (Port 5173)...
start "ChronoVision Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================================
echo   ChronoVision is launching!
echo   Frontend: http://localhost:5173
echo   Backend API: http://localhost:8000
echo   API Docs: http://localhost:8000/docs
echo ========================================================
pause
