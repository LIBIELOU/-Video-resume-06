// 内容同步管理器 - 确保管理员修改的内容在所有设备上同步
(function() {
    'use strict';
    
    // 同步间隔时间（毫秒）
    const SYNC_INTERVAL = 30000; // 30秒
    
    // 上次同步时间戳
    let lastSyncTime = 0;
    
    // 同步函数
    function syncContent() {
        const currentTime = Date.now();
        
        // 避免频繁同步
        if (currentTime - lastSyncTime < SYNC_INTERVAL) {
            return;
        }
        
        // 检查服务器内容更新
        fetch('/api/get-content-timestamp')
            .then(response => response.json())
            .then(data => {
                if (data.timestamp && data.timestamp > lastSyncTime) {
                    // 服务器内容有更新，刷新页面
                    console.log('检测到内容更新，正在刷新页面...');
                    window.location.reload(true);
                }
                lastSyncTime = data.timestamp || currentTime;
            })
            .catch(error => {
                console.log('同步内容时出错:', error);
            });
    }
    
    // 页面可见性变化时同步
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            syncContent();
        }
    });
    
    // 定期同步
    setInterval(syncContent, SYNC_INTERVAL);
    
    // 添加手动同步函数
    window.forceSync = function() {
        syncContent();
        showNotification('正在同步内容...', 'info');
    };
    
    console.log('内容同步管理器已加载');
})();