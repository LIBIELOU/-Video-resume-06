Set-Location -Path "D:\B\视频展示"
Write-Host "当前远程仓库配置:"
git remote -v

Write-Host "更新远程仓库URL..."
git remote set-url origin https://github.com/LIBIELOU/-Video-resume-06.git

Write-Host "更新后的远程仓库配置:"
git remote -v

Write-Host "远程仓库已更新为 -Video-resume-06" -ForegroundColor Green