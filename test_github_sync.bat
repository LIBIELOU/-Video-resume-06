@echo off
echo ========================================
echo GitHub API 同步功能测试
echo ========================================
echo.
echo 此脚本将启动本地服务器并打开测试页面
echo.

echo 正在启动本地服务器...
start /B python -m http.server 8000

if errorlevel 1 (
    echo.
    echo Python未安装或出现错误，尝试使用Node.js...
    start /B npx http-server -p 8000
)

echo.
echo 等待服务器启动...
timeout /t 3 /nobreak >nul

echo.
echo 正在打开测试页面...
start http://localhost:8000/test_github_sync.html

echo.
echo 服务器已启动在 http://localhost:8000
echo 测试页面: http://localhost:8000/test_github_sync.html
echo 主页面: http://localhost:8000/index.html
echo.
echo 按任意键停止服务器...
pause >nul

echo.
echo 正在停止服务器...
taskkill /f /im python.exe >nul 2>&1
taskkill /f /im node.exe >nul 2>&1

echo.
echo 测试完成，感谢使用！
pause