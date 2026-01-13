# 网站部署指南

本指南将帮助您将视频展示网站部署到互联网上，使其他人可以通过链接访问。

## 方法一：GitHub Pages（推荐，免费）

### 步骤1：创建GitHub账号
1. 访问 [github.com](https://github.com) 并注册账号

### 步骤2：创建新仓库
1. 点击右上角的 "+" 号，选择 "New repository"
2. 仓库名称填写：`video-portfolio`
3. 选择 "Public"（公开）
4. 勾选 "Add a README file"
5. 点击 "Create repository"

### 步骤3：上传文件
1. 点击 "uploading an existing file" 按钮
2. 将以下文件拖拽到页面：
   - `index.html`
   - `styles.css`
   - `script.js`
3. 在 "Commit changes" 区域填写信息，如 "Initial commit"
4. 点击 "Commit changes"

### 步骤4：启用GitHub Pages
1. 在仓库页面，点击 "Settings" 选项卡
2. 在左侧菜单中找到 "Pages"
3. 在 "Source" 部分选择 "Deploy from a branch"
4. "Branch" 选择 "main"，文件夹选择 "/ (root)"
5. 点击 "Save"

### 步骤5：获取网站链接
几分钟后，您的网站将在以下地址可用：
`https://[您的GitHub用户名].github.io/video-portfolio/`

## 方法二：Netlify（推荐，免费）

### 步骤1：准备文件
1. 将所有网站文件压缩为一个ZIP文件

### 步骤2：部署到Netlify
1. 访问 [netlify.com](https://netlify.com) 并注册账号
2. 登录后，点击 "Sites" 标签页
3. 将ZIP文件拖拽到页面上的部署区域
4. 等待部署完成

### 步骤3：获取网站链接
Netlify会自动生成一个随机URL，如：
`https://amazing-pasteur-123456.netlify.app`

您也可以在网站设置中自定义域名。

## 方法三：Vercel（推荐，免费）

### 步骤1：准备文件
1. 将所有网站文件压缩为一个ZIP文件

### 步骤2：部署到Vercel
1. 访问 [vercel.com](https://vercel.com) 并注册账号
2. 登录后，点击 "New Project"
3. 选择 "Upload" 选项
4. 上传您的ZIP文件
5. 配置项目设置（通常使用默认设置即可）
6. 点击 "Deploy"

### 步骤3：获取网站链接
Vercel会自动生成一个URL，如：
`https://video-portfolio-abc123.vercel.app`

## 方法四：本地服务器（临时分享）

### 使用Python启动本地服务器
1. 打开命令提示符或PowerShell
2. 导航到网站文件夹：
   ```
   cd D:\B\视频展示
   ```
3. 运行以下命令：
   ```
   python -m http.server 8000
   ```
4. 网站将在以下地址可用：
   `http://localhost:8000`

### 使用Node.js启动本地服务器
1. 安装Node.js（如果尚未安装）
2. 打开命令提示符或PowerShell
3. 导航到网站文件夹：
   ```
   cd D:\B\视频展示
   ```
4. 运行以下命令：
   ```
   npx http-server
   ```
5. 网站将在显示的地址可用

## 注意事项

1. **视频文件大小**：如果视频文件较大，建议使用视频托管服务（如YouTube、Vimeo）或云存储（如阿里云OSS、腾讯云COS）

2. **跨域问题**：如果视频存储在不同域名下，可能需要配置CORS策略

3. **移动端适配**：网站已响应式设计，可在各种设备上正常显示

4. **浏览器兼容性**：建议使用现代浏览器（Chrome、Firefox、Safari、Edge）

## 分享网站

部署完成后，您可以通过以下方式分享网站：

1. 直接分享生成的URL链接
2. 在社交媒体上分享链接
3. 将链接添加到名片或宣传材料中
4. 使用短链接服务（如bit.ly）缩短链接

## 更新网站内容

要更新网站内容，只需：

1. 修改本地文件
2. 重新上传到相应的平台
3. 等待平台自动重新部署

GitHub Pages会自动检测文件变化并重新部署，Netlify和Vercel也可以通过重新上传文件来更新内容。