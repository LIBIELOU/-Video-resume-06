// GitHub内容同步管理器
(function() {
    'use strict';
    
    // GitHub配置 - 需要用户替换为实际的token
    const GITHUB_CONFIG = {
        username: 'LIBIELOU',
        repository: '-Video-resume-06',
        filePath: 'website-content.json',
        branch: 'main',
        // 注意：实际使用时需要创建GitHub Personal Access Token
        // 由于安全考虑，不建议在前端硬编码token，可以通过环境变量或其他方式提供
        apiToken: '' // 在实际部署时需要设置
    };
    
    // 内容缓存
    let contentCache = null;
    let lastSyncTime = 0;
    
    // 获取GitHub API URL
    function getGitHubApiUrl() {
        return `https://api.github.com/repos/${GITHUB_CONFIG.username}/${GITHUB_CONFIG.repository}/contents/${GITHUB_CONFIG.filePath}?ref=${GITHUB_CONFIG.branch}`;
    }
    
    // 从GitHub读取内容
    async function loadContentFromGitHub() {
        try {
            const response = await fetch(getGitHubApiUrl(), {
                headers: {
                    'Accept': 'application/vnd.github.v3+json',
                    // 如果有token，添加认证头
                    ...(GITHUB_CONFIG.apiToken && { 'Authorization': `token ${GITHUB_CONFIG.apiToken}` })
                }
            });
            
            if (!response.ok) {
                throw new Error(`GitHub API请求失败: ${response.status}`);
            }
            
            const data = await response.json();
            const content = JSON.parse(atob(data.content));
            
            // 更新缓存
            contentCache = content;
            lastSyncTime = Date.now();
            
            // 保存到本地存储作为备份
            localStorage.setItem('websiteContent', JSON.stringify(content));
            localStorage.setItem('lastSyncTime', lastSyncTime.toString());
            
            return content;
        } catch (error) {
            console.error('从GitHub加载内容失败:', error);
            
            // 降级到本地存储
            const localContent = localStorage.getItem('websiteContent');
            if (localContent) {
                return JSON.parse(localContent);
            }
            
            throw error;
        }
    }
    
    // 保存内容到GitHub
    async function saveContentToGitHub(content) {
        try {
            // 首先获取当前文件的SHA
            const currentData = await fetch(getGitHubApiUrl(), {
                headers: {
                    'Accept': 'application/vnd.github.v3+json',
                    ...(GITHUB_CONFIG.apiToken && { 'Authorization': `token ${GITHUB_CONFIG.apiToken}` })
                }
            });
            
            let sha = '';
            if (currentData.ok) {
                const data = await currentData.json();
                sha = data.sha;
            }
            
            // 准备更新的内容
            const updatedContent = {
                message: `更新网站内容 - ${new Date().toISOString()}`,
                content: btoa(JSON.stringify(content, null, 2)),
                branch: GITHUB_CONFIG.branch,
                ...(sha && { sha })
            };
            
            // 发送更新请求
            const response = await fetch(getGitHubApiUrl(), {
                method: 'PUT',
                headers: {
                    'Accept': 'application/vnd.github.v3+json',
                    'Content-Type': 'application/json',
                    ...(GITHUB_CONFIG.apiToken && { 'Authorization': `token ${GITHUB_CONFIG.apiToken}` })
                },
                body: JSON.stringify(updatedContent)
            });
            
            if (!response.ok) {
                throw new Error(`保存到GitHub失败: ${response.status}`);
            }
            
            // 更新缓存
            contentCache = content;
            lastSyncTime = Date.now();
            
            // 保存到本地存储
            localStorage.setItem('websiteContent', JSON.stringify(content));
            localStorage.setItem('lastSyncTime', lastSyncTime.toString());
            
            return true;
        } catch (error) {
            console.error('保存内容到GitHub失败:', error);
            
            // 降级到本地存储
            localStorage.setItem('websiteContent', JSON.stringify(content));
            
            throw error;
        }
    }
    
    // 公共API
    window.GitHubContentSync = {
        // 加载内容
        async load() {
            // 如果有缓存且未过期，直接返回
            if (contentCache && (Date.now() - lastSyncTime) < 60000) { // 1分钟缓存
                return contentCache;
            }
            
            return await loadContentFromGitHub();
        },
        
        // 保存内容
        async save(content) {
            try {
                await saveContentToGitHub(content);
                return true;
            } catch (error) {
                console.error('保存失败:', error);
                return false;
            }
        },
        
        // 配置GitHub Token
        setToken(token) {
            GITHUB_CONFIG.apiToken = token;
            // 只有当用户选择记住时才保存到localStorage
            const rememberToken = localStorage.getItem('rememberGitHubToken') === 'true';
            if (rememberToken) {
                localStorage.setItem('githubToken', token);
            }
        },
        
        // 从本地存储加载token
        loadToken() {
            // 首先检查是否选择记住token
            const rememberToken = localStorage.getItem('rememberGitHubToken') === 'true';
            if (rememberToken) {
                const token = localStorage.getItem('githubToken');
                if (token) {
                    GITHUB_CONFIG.apiToken = token;
                    console.log('已从记住的存储加载GitHub Token');
                }
                return token || '';
            }
            
            // 如果没有选择记住，也尝试从临时存储加载
            const tempToken = localStorage.getItem('githubToken');
            if (tempToken) {
                GITHUB_CONFIG.apiToken = tempToken;
                console.log('已从临时存储加载GitHub Token');
                return tempToken;
            }
            
            console.log('未找到GitHub Token');
            return '';
        }
    };
    
    // 页面加载时初始化
    document.addEventListener('DOMContentLoaded', function() {
        // 加载保存的token
        GitHubContentSync.loadToken();
        
        // 如果没有token，显示配置提示
        if (!GITHUB_CONFIG.apiToken) {
            console.warn('未配置GitHub Token，某些功能可能不可用');
        }
    });
    
    console.log('GitHub内容同步管理器已加载');
})();