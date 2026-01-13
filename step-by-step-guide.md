# GitHub Pages 部署详细步骤指南

请按照以下步骤操作，我会为每一步提供详细说明：

## 第一步：创建新仓库

1. 在GitHub主页，点击右上角的 **"+"** 号
2. 从下拉菜单中选择 **"New repository"**
3. 填写仓库信息：
   - **Repository name**: `video-portfolio`（必须完全一致）
   - **Description**: `个人视频作品展示网站`（可选）
   - 选择 **Public**（必须公开才能使用GitHub Pages）
   - **不要**勾选 "Add a README file"
4. 点击 **"Create repository"** 按钮

## 第二步：上传文件

1. 在新创建的仓库页面，找到绿色的 **"<> Code"** 按钮
2. 点击它，然后选择 **"uploading an existing file"** 选项
3. 将以下文件从您的电脑拖拽到页面上：
   - `index.html`
   - `styles.css`
   - `script.js`
4. 在页面底部的 **"Commit changes"** 区域：
   - 第一行填写：`Initial commit`
   - 第二行填写：`添加视频作品展示网站文件`
5. 点击 **"Commit changes"** 按钮

## 第三步：启用GitHub Pages

1. 在仓库页面，点击顶部的 **"Settings"** 选项卡
2. 在左侧菜单中，向下滚动找到 **"Pages"** 选项
3. 点击 **"Pages"**
4. 在 **"Source"** 部分：
   - 点击 **"Branch"** 下拉菜单，选择 **"main"**
   - 确保文件夹选择的是 **"/ (root)"**
5. 点击 **"Save"** 按钮

## 第四步：获取网站链接

1. 保存后，等待几分钟（最多10分钟）
2. 在Pages设置页面会显示一条绿色提示："Your site is published at"
3. 您的网站地址将是：`https://[您的GitHub用户名].github.io/video-portfolio/`

## 验证网站

1. 点击显示的链接访问您的网站
2. 检查所有功能是否正常：
   - 页面加载
   - 视频播放
   - 管理员登录功能

## 如果遇到问题

### 网站显示404错误
- 确保仓库名称为 `video-portfolio`（完全一致）
- 等待最多10分钟让GitHub完成部署

### 文件未正确加载
- 检查文件名大小写是否正确
- 确保所有三个核心文件都已上传

### 视频无法播放
- 检查视频文件路径
- 确保视频格式受浏览器支持

## 更新网站内容

以后要更新网站时：
1. 修改本地文件
2. 回到GitHub仓库
3. 点击要更新的文件
4. 点击右上角的铅笔图标编辑
5. 粘贴新内容，滚动到底部
6. 填写更新说明，点击 "Commit changes"

完成后，您就可以将链接分享给任何人，他们都能通过链接访问您的视频作品展示网站！