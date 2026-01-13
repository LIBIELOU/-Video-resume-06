# GitHub API 内容同步功能

## 概述

此功能允许网站内容（特别是简历内容）通过GitHub API进行跨设备实时同步。当管理员修改内容后，所有访问者都能看到最新的内容。

## 功能特点

- **实时同步**: 内容修改后立即同步到GitHub仓库
- **跨设备访问**: 任何设备都能访问最新内容
- **本地备份**: 自动保存到本地存储作为备份
- **安全认证**: 使用GitHub Personal Access Token进行API认证
- **容错机制**: GitHub不可用时自动降级到本地存储

## 使用指南

### 1. 获取GitHub Personal Access Token

1. 登录您的GitHub账号
2. 进入 Settings > Developer settings > Personal access tokens
3. 点击 "Generate new token (classic)"
4. 选择以下权限：
   - ✅ repo (Full control of private repositories)
   - ✅ workflow (Update GitHub Action workflows)
5. 点击 "Generate token"
6. 复制生成的token（注意：token只显示一次）

### 2. 配置GitHub Token

#### 方法一：通过管理员面板配置

1. 访问网站并点击"管理员"按钮
2. 使用管理员账号登录（用户名：admin，密码：admin123）
3. 在管理员面板中点击"配置GitHub"按钮
4. 输入您的Personal Access Token
5. 可选择"记住token"（仅存储在本地浏览器中）
6. 点击"保存配置"

#### 方法二：通过测试页面配置

1. 运行 `test_github_sync.bat` 启动测试服务器
2. 在打开的测试页面中输入Token
3. 点击"设置Token"

### 3. 测试同步功能

#### 使用测试页面

1. 启动测试服务器：运行 `test_github_sync.bat`
2. 访问测试页面：http://localhost:8000/test_github_sync.html
3. 输入测试内容并点击"保存内容"
4. 在不同设备或浏览器中访问同一页面
5. 点击"加载内容"验证同步是否成功

#### 使用主网站

1. 访问主页面：http://localhost:8000/index.html
2. 登录管理员账号
3. 打开简历侧边栏并修改内容
4. 点击"保存简历"按钮
5. 在其他设备或浏览器中访问网站
6. 打开简历侧边栏查看内容是否已同步

## 文件结构

```
D:\B\视频展示\
├── github-content-sync.js    # GitHub API同步核心模块
├── website-content.json      # 网站内容数据结构
├── test_github_sync.html     # API同步测试页面
├── test_github_sync.bat      # 测试启动脚本
├── GITHUB_SYNC_README.md     # 本说明文档
└── index.html                # 主页面（已集成同步功能）
```

## 技术实现

### 数据结构

网站内容存储在GitHub仓库的`website-content.json`文件中，结构如下：

```json
{
  "resume": {
    "lastUpdated": "2026-01-13T00:00:00.000Z",
    "content": "简历的HTML内容"
  },
  "website": {
    "lastUpdated": "2026-01-13T00:00:00.000Z",
    "content": {
      "title": "网站标题",
      "slides": [],
      "aigcItems": [],
      "videoItems": [],
      "accountItems": []
    }
  }
}
```

### 同步流程

1. **保存内容**:
   - 获取当前内容
   - 从GitHub加载现有数据
   - 更新相应部分的内容和时间戳
   - 通过GitHub API保存到仓库

2. **加载内容**:
   - 从GitHub API获取最新内容
   - 更新页面显示
   - 保存到本地存储作为备份

3. **容错处理**:
   - GitHub API不可用时降级到本地存储
   - 自动重试机制
   - 错误提示和状态显示

## 安全注意事项

1. **Token安全**:
   - Personal Access Token具有完整仓库访问权限
   - 不要在公共设备上选择"记住token"
   - 定期更换token以提高安全性

2. **数据安全**:
   - 敏感信息不要存储在简历中
   - 定期检查仓库内容确保没有意外泄露

## 故障排除

### 常见问题

1. **Token无效**:
   - 检查token是否已过期
   - 确认token具有必要的权限

2. **仓库不存在**:
   - 确认仓库名称和所有者正确
   - 检查token是否有访问权限

3. **网络问题**:
   - 检查网络连接
   - 确认防火墙没有阻止GitHub API访问

4. **内容不同步**:
   - 检查浏览器控制台错误信息
   - 尝试清除浏览器缓存
   - 验证GitHub仓库中的内容是否正确更新

### 调试方法

1. 打开浏览器开发者工具（F12）
2. 查看控制台日志
3. 检查网络请求是否成功
4. 使用测试页面验证API连接

## 更新和维护

1. **定期更新Token**:
   - 建议每3个月更换一次token
   - 在GitHub设置中撤销不再使用的token

2. **监控仓库**:
   - 定期检查仓库内容
   - 确认没有异常提交

3. **备份重要内容**:
   - 定期导出重要内容
   - 保留本地备份副本

## 联系支持

如遇到问题或需要帮助，请：
1. 查看浏览器控制台错误信息
2. 检查本故障排除部分
3. 提供详细的错误描述和环境信息