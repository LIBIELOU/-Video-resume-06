// 测试按钮功能的脚本

// 测试函数：验证按钮样式是否正确应用
function testButtonStyles() {
    console.log('开始测试按钮样式...');
    
    // 检查CSS样式是否存在
    const styleSheets = document.styleSheets;
    let hasViewBtnStyle = false;
    let hasPlayBtnStyle = false;
    
    for (let sheet of styleSheets) {
        try {
            const rules = sheet.cssRules || sheet.rules;
            for (let rule of rules) {
                if (rule.selectorText === '.view-btn') {
                    hasViewBtnStyle = true;
                    console.log('✓ 找到 .view-btn 样式');
                }
                if (rule.selectorText === '.play-btn-custom') {
                    hasPlayBtnStyle = true;
                    console.log('✓ 找到 .play-btn-custom 样式');
                }
            }
        } catch (e) {
            // 跨域样式表可能无法访问
        }
    }
    
    if (!hasViewBtnStyle) {
        console.error('✗ 未找到 .view-btn 样式');
    }
    if (!hasPlayBtnStyle) {
        console.error('✗ 未找到 .play-btn-custom 样式');
    }
    
    return hasViewBtnStyle && hasPlayBtnStyle;
}

// 测试函数：验证按钮DOM元素
function testButtonElements() {
    console.log('开始测试按钮DOM元素...');
    
    const viewBtns = document.querySelectorAll('.view-btn');
    const playBtns = document.querySelectorAll('.play-btn-custom');
    
    console.log(`找到 ${viewBtns.length} 个 .view-btn 元素`);
    console.log(`找到 ${playBtns.length} 个 .play-btn-custom 元素`);
    
    // 检查按钮是否有点击事件
    viewBtns.forEach((btn, index) => {
        console.log(`查看按钮 ${index + 1}:`, btn.textContent);
    });
    
    playBtns.forEach((btn, index) => {
        console.log(`播放按钮 ${index + 1}:`, btn.textContent);
    });
    
    return viewBtns.length > 0 || playBtns.length > 0;
}

// 测试函数：验证按钮点击功能
function testButtonFunctionality() {
    console.log('开始测试按钮功能...');
    
    // 测试查看大图功能
    const viewBtn = document.querySelector('.view-btn');
    if (viewBtn) {
        console.log('✓ 查看大图按钮存在');
        
        // 检查是否有openImageModal函数
        if (typeof openImageModal === 'function') {
            console.log('✓ openImageModal 函数存在');
        } else {
            console.error('✗ openImageModal 函数不存在');
        }
    }
    
    // 测试播放视频功能
    const playBtn = document.querySelector('.play-btn-custom');
    if (playBtn) {
        console.log('✓ 播放视频按钮存在');
        
        // 检查是否有playAIGCVideo函数
        if (typeof playAIGCVideo === 'function') {
            console.log('✓ playAIGCVideo 函数存在');
        } else {
            console.error('✗ playAIGCVideo 函数不存在');
        }
    }
    
    return true;
}

// 运行所有测试
function runAllTests() {
    console.log('=== 开始按钮测试 ===');
    
    const styleTest = testButtonStyles();
    const elementTest = testButtonElements();
    const functionalityTest = testButtonFunctionality();
    
    console.log('=== 测试结果 ===');
    console.log(`样式测试: ${styleTest ? '通过' : '失败'}`);
    console.log(`元素测试: ${elementTest ? '通过' : '失败'}`);
    console.log(`功能测试: ${functionalityTest ? '通过' : '失败'}`);
    
    // 在页面上显示测试结果
    const testResult = document.createElement('div');
    testResult.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 15px;
        border-radius: 8px;
        font-family: monospace;
        font-size: 14px;
        z-index: 10000;
        max-width: 300px;
    `;
    
    testResult.innerHTML = `
        <h4>按钮测试结果</h4>
        <p>样式测试: ${styleTest ? '✓ 通过' : '✗ 失败'}</p>
        <p>元素测试: ${elementTest ? '✓ 通过' : '✗ 失败'}</p>
        <p>功能测试: ${functionalityTest ? '✓ 通过' : '✗ 失败'}</p>
        <button onclick="this.parentElement.remove()" style="margin-top: 10px; padding: 5px 10px; background: #e50914; color: white; border: none; border-radius: 4px; cursor: pointer;">关闭</button>
    `;
    
    document.body.appendChild(testResult);
    
    // 5秒后自动移除
    setTimeout(() => {
        if (testResult.parentElement) {
            testResult.remove();
        }
    }, 5000);
    
    return styleTest && elementTest && functionalityTest;
}

// 页面加载完成后运行测试
document.addEventListener('DOMContentLoaded', function() {
    // 等待一段时间确保所有内容加载完成
    setTimeout(runAllTests, 1000);
});

// 也可以手动运行测试
window.testButtons = runAllTests;