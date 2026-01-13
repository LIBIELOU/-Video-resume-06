@echo off
echo 正在整理项目文件...
echo.

:: 删除测试文件
echo 删除测试文件...
del /Q test_*.html 2>nul
del /Q debug_*.html 2>nul
del /Q inline_test.html 2>nul
del /Q simple_test.html 2>nul
del /Q serve.html 2>nul

:: 合并相似的服务器启动文件
echo 保留最完整的服务器启动文件，删除重复的...
:: start-server.bat 是最完整的，保留它
del /Q serve.bat 2>nul
del /Q start_server.bat 2>nul
del /Q start.py 2>nul
del /Q simple_serve.py 2>nul

:: 检查Node.js服务器文件
echo 检查Node.js服务器文件...
if exist server.js (
    echo 保留 server.js
) else (
    echo server.js 不存在
)

if exist start_server.js (
    echo 保留 start_server.js
) else (
    echo start_server.js 不存在
)

:: 检查PowerShell脚本
echo 检查PowerShell脚本...
if exist run_server.ps1 (
    echo 保留 run_server.ps1
) else (
    echo run_server.ps1 不存在
)

:: 检查批处理文件
echo 检查批处理文件...
if exist open_test.bat (
    echo 保留 open_test.bat
) else (
    echo open_test.bat 不存在
)

echo.
echo 项目文件整理完成！
echo.
echo 保留的文件：
echo - start-server.bat (推荐使用的服务器启动脚本)
echo - server.js (Node.js服务器)
echo - start_server.js (备用Node.js服务器)
echo - run_server.ps1 (PowerShell服务器脚本)
echo - open_test.bat (测试批处理文件)
echo.
pause