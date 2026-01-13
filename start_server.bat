@echo off
cd /d "D:\B\视频展示"
echo Starting server at http://localhost:8000
python -m http.server 8000
pause