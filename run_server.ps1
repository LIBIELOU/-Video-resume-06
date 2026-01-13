Set-Location "D:\B\视频展示"
Start-Process node -ArgumentList "server.js" -NoNewWindow
Write-Host "Server should be running at http://localhost:8000"