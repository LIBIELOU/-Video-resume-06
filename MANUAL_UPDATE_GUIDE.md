# 更新GitHub远程仓库指南

## 步骤说明

由于命令行执行遇到问题，请手动执行以下步骤来更新远程仓库：

### 1. 打开命令提示符或Git Bash
- 按 `Win + R`，输入 `cmd` 或 `git bash`，然后按回车

### 2. 导航到项目目录
```bash
cd /d "D:\B\视频展示"
```

### 3. 检查当前远程仓库
```bash
git remote -v
```

### 4. 更新远程仓库URL
```bash
git remote set-url origin https://github.com/LIBIELOU/-Video-resume-06.git
```

### 5. 验证更新
```bash
git remote -v
```

### 6. 添加所有更改
```bash
git add .
```

### 7. 提交更改
```bash
git commit -m "修复跨设备内容同步问题并更新仓库到 -Video-resume-06"
```

### 8. 推送到新仓库
```bash
git push -u origin main
```

## 注意事项
- 如果推送时提示认证错误，可能需要配置GitHub Personal Access Token
- 确保新仓库 -Video-resume-06 已经在GitHub上创建
- 如果遇到权限问题，确保您有推送到该仓库的权限

## 完成后的操作
推送完成后，您的网站将部署到新的GitHub仓库地址，并且所有跨设备同步功能已经修复。