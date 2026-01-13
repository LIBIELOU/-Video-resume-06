# 项目文档

## 项目概述

这是一个个人视频作品展示网站，用于展示视频制作、特效作品和个人简历。

## 功能特性

### 1. 视频播放功能
- AI影片播放
- 视频作品展示
- 特效作品演示
- 支持模态框播放

### 2. 个人简历
- 侧边栏简历展示
- 可编辑内容
- 工作经历展示
- 技能展示

### 3. 响应式设计
- 适配不同屏幕尺寸
- 移动端友好
- 现代UI设计

## 技术栈

- HTML5
- CSS3
- JavaScript
- Font Awesome图标
- 响应式设计

## 文件结构

```
D:\B\视频展示\
├── index.html           # 主页面
├── styles.css           # 样式文件
├── script.js            # JavaScript脚本
├── server.js            # Node.js服务器
├── start_server.js      # 备用Node.js服务器
├── run_server.ps1       # PowerShell服务器脚本
├── start-server.bat     # 服务器启动批处理（推荐）
├── open_test.bat        # 测试批处理文件
├── 毕文浩简历 (1).pdf    # 简历PDF文件
└── deployment-guide.md  # 部署指南
```

## 开发历史

### 视频播放功能修改总结

已成功修改代码，使AI影片、视频作品和特效作品支持视频点播功能。

#### 1. AI影片部分
- 保留了现有的视频播放功能
- 使用 `playAIGCVideo` 函数处理视频播放
- 视频覆盖层使用 `video-play-overlay` 样式

#### 2. 视频作品部分
- 为播放覆盖层添加了点击事件：`onclick="playVideoInModal('${item.videoUrl}', '${item.title}', '${item.description}')"`
- 保留了现有的点击事件处理
- 视频缩略图悬停时显示播放按钮

#### 3. 特效作品部分
- 为特效项添加了点击事件监听器
- 保留了现有的视频播放功能
- 确保视频和图片都能正确显示

### 播放按钮优化历程

1. **初始问题**：网页视频点击播放，鼠标悬停位置不正确
2. **多次迭代**：经过多次修改，优化了播放按钮的样式和定位
3. **最终方案**：使用统一的CSS定位方式，确保所有播放按钮正确居中

## 部署指南

详细的部署步骤请参考 [deployment-guide.md](deployment-guide.md)

## 常见问题

### Q: 播放按钮不居中
A: 检查CSS中的 `.play-overlay::before` 样式，确保使用 `position: relative` 而不是 `position: absolute`

### Q: 视频无法播放
A: 检查视频文件路径和格式，确保使用支持的格式（如MP4）

### Q: 简历侧边栏无法打开
A: 检查JavaScript中的 `toggleResumeSidebar` 函数是否正确绑定

## 维护说明

1. **定期更新**：定期更新作品集和简历内容
2. **备份文件**：定期备份重要文件
3. **测试功能**：定期测试所有功能是否正常
4. **优化性能**：优化图片和视频大小，提高加载速度

## 联系方式

如有问题，请联系：
- 邮箱：yourname@example.com
- 微信：your-wechat-id