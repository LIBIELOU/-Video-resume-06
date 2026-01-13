# 更改记录

## 2026-01-13
1. 修复跨设备内容同步问题：
   - 修改了loadVideosFromStorage()函数，确保在页面加载时从GitHub获取最新内容
   - 修改了loadImagesFromStorage()函数，确保在页面加载时从GitHub获取最新内容
   - 修改了loadContactData()函数，确保在页面加载时从GitHub获取最新内容
   - 修改了loadContentData()函数，确保在页面加载时从GitHub获取最新内容
   - 修改了loadResumeContent()函数，确保在页面加载时从GitHub获取最新内容
   - 所有加载函数现在都会先尝试从GitHub加载内容，即使没有登录管理员

2. 更新GitHub仓库：
   - 将github-content-sync.js中的仓库名称从 -Video-resume-01 更新为 -Video-resume-06

## 待完成
- 更新git远程仓库URL并推送代码到新仓库