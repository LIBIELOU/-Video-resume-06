@echo off
echo Opening test video playback page in browser...
start "" "http://localhost:8000/test_video_playback.html"
echo If server is not running, please start it manually or run:
echo python -m http.server 8000
echo.
echo Then open: http://localhost:8000/test_video_playback.html
pause