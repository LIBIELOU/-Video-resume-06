@echo off
echo 正在启动本地服务器...
echo.
echo 请选择启动方式：
echo 1. Python HTTP服务器
echo 2. Node.js HTTP服务器
echo 3. 退出
echo.
set /p choice="请输入选项 (1-3): "

if "%choice%"=="1" goto python
if "%choice%"=="2" goto nodejs
if "%choice%"=="3" goto end
goto invalid

:python
echo.
echo 正在使用Python启动HTTP服务器...
python -m http.server 8000
if errorlevel 1 goto python_error
goto end

:python_error
echo.
echo Python未安装或出现错误。
echo 请确保已安装Python并添加到PATH环境变量。
echo.
pause
goto end

:nodejs
echo.
echo 正在使用Node.js启动HTTP服务器...
npx http-server -p 8000 -o
if errorlevel 1 goto nodejs_error
goto end

:nodejs_error
echo.
echo Node.js未安装或出现错误。
echo 请确保已安装Node.js并添加到PATH环境变量。
echo 或者访问 https://nodejs.org 下载安装。
echo.
pause
goto end

:invalid
echo.
echo 无效选项，请重新运行脚本。
echo.
pause
goto end

:end
echo.
echo 服务器已停止。
pause