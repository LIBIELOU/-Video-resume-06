# 网站部署指南

本指南将帮助您将视频展示网站部署到互联网上，使其他人可以通过链接访问。

## 方法一：GitHub Pages（推荐，免费）

### 步骤1：创建GitHub账号
1. 访问 [github.com](https://github.com) 并注册账号
2. 完成邮箱验证

### 步骤2：创建新仓库
1. 点击右上角的 "+" 号，选择 "New repository"
2. 仓库名称填写：`video-portfolio`
3. 选择 "Public"（必须选择公开才能使用GitHub Pages）
4. 不要勾选 "Add a README file"（我们已经有了）
5. 点击 "Create repository"

### 步骤3：上传文件

#### 方法A：网页上传（最简单）
1. 点击 "uploading an existing file" 按钮
2. 将以下文件拖拽到页面：
   - `index.html`
   - `styles.css`
   - `script.js`
   - `毕文浩简历 (1).pdf`（如果需要）
3. 等待上传完成
4. 点击 "Commit changes"

#### 方法B：使用Git命令行
1. 在本地安装Git
2. 打开命令行，进入项目目录
3. 初始化Git仓库：
   ```
   git init
   git add .
   git commit -m "Initial commit"
   ```
4. 添加远程仓库：
   ```
   git remote add origin https://github.com/你的用户名/video-portfolio.git
   git branch -M main
   git push -u origin main
   ```

### 步骤4：启用GitHub Pages
1. 在仓库页面，点击 "Settings"
2. 在左侧菜单中找到 "Pages"
3. 在 "Source" 下选择 "Deploy from a branch"
4. "Branch" 选择 "main"，文件夹选择 "/ (root)"
5. 点击 "Save"

### 步骤5：访问网站
1. 等待几分钟部署完成
2. 在Pages页面会显示网站链接，格式为：`https://你的用户名.github.io/video-portfolio`
3. 点击链接访问网站

## 方法二：Netlify（推荐，功能更强）

### 步骤1：注册Netlify账号
1. 访问 [netlify.com](https://www.netlify.com)
2. 使用GitHub账号登录

### 步骤2：部署网站
1. 点击 "New site from Git"
2. 选择 "GitHub"
3. 授权Netlify访问你的GitHub
4. 选择 `video-portfolio` 仓库
5. 保持默认设置，点击 "Deploy site"

### 步骤3：访问网站
1. 部署完成后，Netlify会提供一个随机域名
2. 可以在 "Site settings" 中修改为自定义域名

## 方法三：Vercel（推荐，速度快）

### 步骤1：注册Vercel账号
1. 访问 [vercel.com](https://vercel.com)
2. 使用GitHub账号登录

### 步骤2：导入项目
1. 点击 "New Project"
2. 选择 `video-portfolio` 仓库
3. 保持默认设置，点击 "Deploy"

### 步骤3：访问网站
1. 部署完成后，Vercel会提供一个域名
2. 可以在项目设置中修改为自定义域名

## 方法四：传统虚拟主机

### 步骤1：准备文件
1. 确保所有文件都在同一目录中
2. 检查文件路径是否正确

### 步骤2：上传文件
1. 使用FTP工具（如FileZilla）连接虚拟主机
2. 将所有文件上传到网站根目录
3. 确保文件权限正确（通常为644）

### 步骤3：访问网站
1. 通过浏览器访问你的域名
2. 检查网站是否正常显示

## 常见问题

### Q: 网站显示不正常
A: 检查以下项目：
1. 确保所有CSS和JS文件都已上传
2. 检查文件路径是否正确
3. 使用浏览器开发者工具检查错误信息

### Q: 视频无法播放
A: 检查以下项目：
1. 确保视频文件格式正确（MP4格式最兼容）
2. 检查视频文件路径
3. 确保服务器支持视频文件类型

### Q: GitHub Pages部署失败
A: 尝试以下解决方案：
1. 确保仓库名称正确
2. 检查文件大小是否超过限制（单个文件不超过100MB）
3. 等待几分钟再刷新页面

## 维护建议

1. **定期备份**：定期备份网站文件到本地或其他位置
2. **更新内容**：定期更新作品集和简历内容
3. **性能优化**：定期检查网站加载速度，优化图片和视频大小
4. **安全检查**：定期检查网站链接和功能是否正常

## 联系方式

如果在部署过程中遇到问题，可以通过以下方式获取帮助：
- GitHub Issues：在仓库中创建问题
- 邮箱：yourname@example.com
- 微信：your-wechat-id