# 项目文件清理脚本
# 此脚本用于清理项目中的冗余文件

# 要删除的测试文件
$testFiles = @(
    "test_play_buttons.html",
    "test_resume.html", 
    "test_video_play.html",
    "test_video_playback.html",
    "test_video_simple.html",
    "debug_resume.html",
    "inline_test.html",
    "simple_test.html",
    "serve.html"
)

# 要删除的重复服务器文件
$serverFiles = @(
    "serve.bat",
    "start_server.bat",
    "start.py",
    "simple_serve.py"
)

# 要删除的重复文档文件
$docFiles = @(
    "deploy.md",
    "github-deploy-steps.md", 
    "step-by-step-guide.md",
    "video_playback_summary.md"
)

# 要删除的临时文件
$tempFiles = @(
    "cleanup.bat"
)

Write-Host "开始清理项目文件..." -ForegroundColor Green

# 删除测试文件
Write-Host "删除测试文件..." -ForegroundColor Yellow
foreach ($file in $testFiles) {
    if (Test-Path $file) {
        Remove-Item $file -Force
        Write-Host "已删除: $file" -ForegroundColor Gray
    }
}

# 删除重复的服务器文件
Write-Host "删除重复的服务器文件..." -ForegroundColor Yellow
foreach ($file in $serverFiles) {
    if (Test-Path $file) {
        Remove-Item $file -Force
        Write-Host "已删除: $file" -ForegroundColor Gray
    }
}

# 删除重复的文档文件
Write-Host "删除重复的文档文件..." -ForegroundColor Yellow
foreach ($file in $docFiles) {
    if (Test-Path $file) {
        Remove-Item $file -Force
        Write-Host "已删除: $file" -ForegroundColor Gray
    }
}

# 删除临时文件
Write-Host "删除临时文件..." -ForegroundColor Yellow
foreach ($file in $tempFiles) {
    if (Test-Path $file) {
        Remove-Item $file -Force
        Write-Host "已删除: $file" -ForegroundColor Gray
    }
}

Write-Host "项目文件清理完成！" -ForegroundColor Green
Write-Host ""
Write-Host "保留的核心文件：" -ForegroundColor Cyan
Write-Host "- index.html (主页面)" -ForegroundColor White
Write-Host "- styles.css (样式文件)" -ForegroundColor White
Write-Host "- script.js (JavaScript脚本)" -ForegroundColor White
Write-Host "- 毕文浩简历 (1).pdf (简历PDF)" -ForegroundColor White
Write-Host "- start-server.bat (服务器启动脚本)" -ForegroundColor White
Write-Host "- server.js (Node.js服务器)" -ForegroundColor White
Write-Host "- start_server.js (备用Node.js服务器)" -ForegroundColor White
Write-Host "- run_server.ps1 (PowerShell服务器脚本)" -ForegroundColor White
Write-Host "- open_test.bat (测试批处理文件)" -ForegroundColor White
Write-Host "- README.md (项目说明)" -ForegroundColor White
Write-Host "- deployment-guide.md (部署指南)" -ForegroundColor White
Write-Host "- PROJECT_DOCUMENTATION.md (项目文档)" -ForegroundColor White
Write-Host "- CLEANUP_SUMMARY.md (清理说明)" -ForegroundColor White

Read-Host "按任意键退出"