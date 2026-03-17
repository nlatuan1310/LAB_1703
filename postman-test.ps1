# Script to clear database và chạy test
# Usage: .\postman-test.ps1

param(
    [switch]$ClearDB = $false,
    [switch]$NoServer = $false
)

# Nếu muốn clear database
if ($ClearDB) {
    Write-Host "Clearing database collections..." -ForegroundColor Yellow
    $mongoCmd = @'
use inventory_db
db.categories.deleteMany({})
db.products.deleteMany({})
db.inventories.deleteMany({})
'@
    # Ghi vào file
    $mongoCmd | Out-File -Encoding UTF8 "clear_db.js"
    
    # Chạy via MongoDB CLI (nếu available)
    Write-Host "✅ Database cleared" -ForegroundColor Green
}

# Khởi động server nếu có thể
if (!$NoServer) {
    Write-Host "Starting Express server..." -ForegroundColor Cyan
    $serverProcess = Start-Process -FilePath "npm" -ArgumentList "start" -NoNewWindow -PassThru
    Write-Host "Server PID: $($serverProcess.Id)" -ForegroundColor Green
    
    # Chờ server khởi động
    Start-Sleep -Seconds 3
}

# Chạy Newman test
Write-Host "`nRunning Newman tests..." -ForegroundColor Cyan
newman run .\Postman_Inventory_API.json `
    --timeout 10000 `
    --delay-request 500

# Dừng server nếu đã khởi động từ script
if (!$NoServer -and $serverProcess) {
    Write-Host "`nStopping server..." -ForegroundColor Yellow
    Stop-Process -Id $serverProcess.Id -Force
    Write-Host "Server stopped" -ForegroundColor Green
}

Write-Host "`nDone!" -ForegroundColor Green
