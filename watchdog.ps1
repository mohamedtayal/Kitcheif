# Smart Kitchen Services Watchdog & Recovery Script
# This script monitors the Backend and Frontend and restarts them if they are unresponsive.

$BackendUrl = "http://127.0.0.1:8000/health"
$FrontendUrl = "http://localhost:3000"
$LogFile = "services_health.log"
$TimeoutSeconds = 5

function Write-Log {
    param($Message)
    $Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    "$Timestamp : $Message" | Out-File -FilePath $LogFile -Append
    Write-Host "$Timestamp : $Message"
}

function Restart-Backend {
    Write-Log "Restarting Backend Service..."
    Get-Process -Name "python" -ErrorAction SilentlyContinue | Stop-Process -Force
    Start-Sleep -Seconds 2
    Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd backend; & 'C:\Users\Click Labtop\AppData\Local\Python\bin\python.exe' main.py" -WindowStyle Normal
    Write-Log "Backend Restarted."
}

function Restart-Frontend {
    Write-Log "Restarting Frontend Service..."
    Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
    Start-Sleep -Seconds 2
    Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev" -WindowStyle Normal
    Write-Log "Frontend Restarted."
}

Write-Log "Starting Health Check Watchdog..."

# 1. Check Backend
try {
    $response = Invoke-WebRequest -Uri $BackendUrl -TimeoutSec $TimeoutSeconds -UseBasicParsing
    if ($response.StatusCode -ne 200) {
        Write-Log "Backend returned unhealthy status: $($response.StatusCode)"
        Restart-Backend
    } else {
        Write-Log "Backend is Healthy."
    }
} catch {
    Write-Log "Backend is NOT responding. Attempting Recovery..."
    Restart-Backend
}

# 2. Check Frontend
try {
    $response = Invoke-WebRequest -Uri $FrontendUrl -TimeoutSec $TimeoutSeconds -UseBasicParsing
    Write-Log "Frontend is Healthy."
} catch {
    Write-Log "Frontend is NOT responding. Attempting Recovery..."
    Restart-Frontend
}

Write-Log "Health Check Cycle Completed."
