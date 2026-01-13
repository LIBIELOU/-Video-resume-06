# GitHub Pages 部署步骤

由于自动部署遇到问题，请按照以下手动步骤操作：

## 步骤1：创建GitHub账号（如果还没有）
1. 访问 [github.com](https://github.com)
2. 点击右上角 "Sign up" 注册账号
3. 完成邮箱验证

## 步骤2：创建新仓库
1. 登录GitHub后，点击右上角的 "+" 号
2. 选择 "New repository"
3. 仓库名称填写：`video-portfolio`
4. 选择 "Public"（必须选择公开才能使用GitHub Pages）
5. **不要**勾选 "Add a README file"（我们已经有了）
6. 点击 "Create repository"

## 步骤3：上传文件

### 方法A：网页上传（最简单）
1. 在新创建的仓库页面，点击 "uploading an existing file"
2. 将以下文件拖拽到页面上：
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`（可选）
   - `deploy.md`（可选）
3. 在下方的 "Commit changes" 框中输入：`Initial commit`
4. 点击 "Commit changes"

### 方法B：使用Git命令行（如果熟悉Git）
1. 在仓库页面，点击 "Code" 按钮
2. 复制HTTPS或SSHURL
3. 在命令行中运行：
   ```
   git remote add origin [复制的URL]
   git branch -M main
   git push -u origin main
   ```

## 步骤4：启用GitHub Pages
1. 在仓库页面，点击 "Settings" 选项卡
2. 在左侧菜单中找到并点击 "Pages"
3. 在 "Source" 部分，选择：
   - Branch: `main`
   - Folder: `/ (root)`
4. 点击 "Save"

## 步骤5：等待部署完成
1. 保存后，页面会显示一条提示信息
2. 等待几分钟让GitHub处理部署
3. 返回Pages设置页面，会显示您的网站地址

## 步骤6：访问网站
您的网站将在以下地址可用：
`https://[您的GitHub用户名].github.io/video-portfolio/`

## 常见问题解决

### 问题1：网站显示404错误
- 确保仓库名称为 `video-portfolio`
- 确保主文件名为 `index.html`
- 等待最多10分钟让GitHub完成部署

### 问题2：样式或脚本不加载
- 检查 `styles.css` 和 `script.js` 文件是否正确上传
- 确保文件名大小写正确（GitHub区分大小写）

### 问题3：视频无法播放
- 确保视频文件已正确上传
- 检查视频文件路径是否正确
- 大视频文件建议使用外部托管服务

## 更新网站内容

要更新网站内容：
1. 修改本地文件
2. 重新上传修改的文件到GitHub仓库
3. 等待GitHub自动重新部署（通常需要几分钟）

## 自定义域名（可选）

如果您想使用自定义域名：
1. 在Pages设置中，点击 "Custom domain"
2. 输入您的域名
3. 按照说明配置DNS记录

完成以上步骤后，您就可以将链接分享给任何人，他们都能通过链接访问您的视频作品展示网站！