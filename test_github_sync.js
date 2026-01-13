// 测试GitHub同步功能的脚本
console.log('开始测试GitHub同步功能...');

// 检查GitHubContentSync是否已加载
function checkGitHubContentSync() {
    if (window.GitHubContentSync) {
        console.log('✓ GitHubContentSync已加载');
        return true;
    } else {
        console.error('✗ GitHubContentSync未加载');
        return false;
    }
}

// 检查Token配置
function checkTokenConfig() {
    if (!window.GitHubContentSync) {
        console.error('✗ GitHubContentSync未加载，无法检查Token');
        return false;
    }
    
    const token = window.GitHubContentSync.loadToken();
    if (token) {
        console.log('✓ GitHub Token已配置');
        // 只显示token的前几个字符，确保安全
        console.log(`Token: ${token.substring(0, 7)}...`);
        return true;
    } else {
        console.error('✗ GitHub Token未配置');
        return false;
    }
}

// 测试GitHub连接
async function testGitHubConnection() {
    if (!checkGitHubContentSync() || !checkTokenConfig()) {
        return false;
    }
    
    try {
        console.log('正在测试GitHub连接...');
        const content = await window.GitHubContentSync.load();
        console.log('✓ GitHub连接成功');
        console.log('加载的内容:', content);
        return true;
    } catch (error) {
        console.error('✗ GitHub连接失败:', error.message);
        return false;
    }
}

// 测试保存内容
async function testSaveContent() {
    if (!checkGitHubContentSync() || !checkTokenConfig()) {
        return false;
    }
    
    try {
        console.log('正在测试保存内容...');
        const testContent = {
            test: true,
            timestamp: new Date().toISOString(),
            message: '这是一个测试内容'
        };
        
        const success = await window.GitHubContentSync.save(testContent);
        
        if (success) {
            console.log('✓ 内容保存成功');
            return true;
        } else {
            console.error('✗ 内容保存失败');
            return false;
        }
    } catch (error) {
        console.error('✗ 保存内容时出错:', error.message);
        return false;
    }
}

// 运行所有测试
async function runAllTests() {
    console.log('=== GitHub同步功能测试 ===');
    
    const syncAvailable = checkGitHubContentSync();
    const tokenConfigured = checkTokenConfig();
    
    if (!syncAvailable || !tokenConfigured) {
        console.error('测试终止：基本条件不满足');
        return;
    }
    
    const connectionSuccess = await testGitHubConnection();
    if (connectionSuccess) {
        await testSaveContent();
    }
    
    console.log('=== 测试完成 ===');
}

// 页面加载后运行测试
document.addEventListener('DOMContentLoaded', function() {
    // 延迟1秒运行测试，确保所有组件都已加载
    setTimeout(runAllTests, 1000);
});

// 也可以手动运行测试
window.testGitHubSync = runAllTests;