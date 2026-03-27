# InsiderShield Start All Services Script

# 1. Start MongoDB
Write-Host "Starting MongoDB..." -ForegroundColor Green
Start-Process "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" -ArgumentList "--dbpath d:\tmp\mongodb\data" -WindowStyle Hidden

# 2. Start Backend
Write-Host "Starting Backend (Port 4000)..." -ForegroundColor Green
Start-Process "node" -ArgumentList "server.js" -WorkingDirectory "d:\Desktop\project hacastra\InsiderShield\backend" -WindowStyle Hidden

# 3. Start AI Engine
Write-Host "Starting AI Engine (Port 5000)..." -ForegroundColor Green
Start-Process ".\venv\Scripts\python" -ArgumentList "app.py" -WorkingDirectory "d:\Desktop\project hacastra\InsiderShield\ai-engine" -WindowStyle Hidden

# 4. Start Frontend
Write-Host "Starting Frontend (Port 5173)..." -ForegroundColor Green
Start-Process "npm" -ArgumentList "run dev" -WorkingDirectory "d:\Desktop\project hacastra\InsiderShield\frontend" -WindowStyle Hidden

# 5. Start Simulator
Write-Host "Starting Simulator..." -ForegroundColor Green
Start-Process "node" -ArgumentList "simulator.js" -WorkingDirectory "d:\Desktop\project hacastra\InsiderShield\backend" -WindowStyle Hidden

Write-Host "All services are starting in the background!" -ForegroundColor Green
Write-Host "Dashboard: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Backend API: http://localhost:4000" -ForegroundColor Cyan
Write-Host "AI Engine: http://localhost:5000" -ForegroundColor Cyan
