# GitHub内容同步功能说明

## 问题背景
在管理员修改内容后，其他设备上的网页不会显示更新的内容。这是由于GitHub Pages是静态托管，服务器端无法动态更新内容。我们使用GitHub API作为中央存储，实现跨设备内容同步。

## 解决方案
使用GitHub API存储和同步网站内容，包括：
- 简历内容
- 联系方式信息
- 其他可编辑内容

## 配置步骤

### 1. 获取GitHub Personal Access Token

1. 登录您的GitHub账号
2. 进入 Settings > Developer settings > Personal access tokens
3. 点击 "Generate new token (classic)"
4. 设置Token名称（如："网站内容同步"）
5. 选择以下权限：
   - ✓ repo (Full control of private repositories)
   - ✓ workflow (Update GitHub Action workflows)
6. 设置过期时间（建议选择较长时间）
7. 点击 "Generate token"
8. **重要**: 复制生成的token（注意：token只显示一次）

### 2. 配置Token

1. 打开网站首页
2. 点击右上角的"管理员"按钮
3. 使用管理员账号登录（用户名：admin，密码：admin123）
4. 在管理员面板中，点击"配置GitHub"按钮
5. 粘贴您的Personal Access Token
6. 可选择"记住token"（将存储在浏览器本地）
7. 点击"保存配置"

### 3. 测试同步功能

1. 在管理员面板中，点击"测试"按钮验证GitHub连接
2. 如果测试成功，您可以开始编辑内容
3. 编辑完成后，内容会自动保存到GitHub

## 故障排除

### 问题1: "未配置GitHub Token"错误
**解决方案**: 按照上述步骤配置GitHub Personal Access Token

### 问题2: "GitHub连接测试失败"错误
**可能原因**:
- Token已过期或无效
- Token权限不足
- 网络连接问题

**解决方案**:
1. 检查Token是否正确
2. 确认Token具有repo权限
3. 尝试重新生成Token
4. 检查网络连接

### 问题3: 内容保存成功但其他设备不显示
**可能原因**:
- 其他设备浏览器缓存了旧内容
- GitHub API请求限制

**解决方案**:
1. 在其他设备上强制刷新页面（Ctrl+F5或Cmd+Shift+R）
2. 清除浏览器缓存
3. 等待几分钟后重试（GitHub API可能有延迟）

### 问题4: Token安全提示
**重要安全提醒**:
- Personal Access Token相当于密码，请妥善保管
- 不要在公共场所或不信任的设备上保存Token
- 定期更换Token以提高安全性
- 如果怀疑Token泄露，立即在GitHub上撤销

## 高级功能

### 测试同步功能
我们提供了测试页面来验证GitHub同步功能：
1. 访问 `test_github_sync.html`
2. 配置Token并测试连接
3. 加载和保存测试内容

### 查看同步日志
打开浏览器开发者工具（F12），在控制台中可以看到详细的同步日志，包括：
- 内容加载状态
- 保存操作结果
- 错误信息

## 技术实现细节

### 数据结构
内容以JSON格式存储在GitHub仓库的`website-content.json`文件中，结构如下：
```json
{
  "resume": {
    "lastUpdated": "2026-01-13T00:00:00.000Z",
    "content": "简历HTML内容"
  },
  "website": {
    "lastUpdated": "2026-01-13T00:00:00.000Z",
    "content": {
      "title": "网站标题",
      "contactInfo": {
        "email": "邮箱地址",
        "phone": "电话号码",
        "location": "地址",
        // ...其他联系方式
      }
      // ...其他网站内容
    }
  }
}
```

### 同步流程
1. **保存内容**:
   - 用户编辑内容
   - 内容保存到localStorage（作为备份）
   - 内容通过GitHub API保存到仓库
   - 显示保存结果

2. **加载内容**:
   - 页面加载时尝试从GitHub获取最新内容
   - 如果GitHub请求失败，使用localStorage中的备份
   - 更新页面显示

### 缓存机制
- 内容缓存1分钟，避免频繁的GitHub API请求
- localStorage作为离线备份
- 自动降级到本地存储

## 常见问题解答

**Q: 为什么需要GitHub Token？**
A: GitHub API需要认证才能读写仓库内容。Personal Access Token是安全的认证方式。

**Q: Token会保存在哪里？**
A: 如果选择"记住token"，Token会保存在浏览器的localStorage中。否则，Token仅在当前会话中有效。

**Q: 内容同步是实时的吗？**
A: 不是实时的。其他设备需要刷新页面或等待一段时间才能看到更新。

**Q: 可以在多个设备上同时编辑吗？**
A: 不建议。同时编辑可能导致内容冲突。建议在一个设备上完成编辑后再在其他设备上查看。

**Q: 如果GitHub API达到限制怎么办？**
A: GitHub API有请求限制。如果达到限制，系统会自动降级到本地存储，您可以稍后重试。

## 联系支持

如果您遇到问题或需要帮助，请：
1. 查看浏览器控制台错误信息
2. 使用测试页面验证配置
3. 检查Token权限和有效期
4. 确认网络连接正常