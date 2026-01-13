// 缓存破坏工具 - 防止网站内容被缓存
(function() {
    'use strict';
    
    // 为所有CSS和JS文件添加版本参数
    function addCacheBusting() {
        // 获取当前时间戳作为版本号
        const version = new Date().getTime();
        
        // 更新CSS链接
        const cssLinks = document.querySelectorAll('link[rel="stylesheet"]');
        cssLinks.forEach(link => {
            if (link.href && !link.href.includes('?v=')) {
                link.href = link.href + '?v=' + version;
            }
        });
        
        // 更新JS脚本
        const scriptTags = document.querySelectorAll('script[src]');
        scriptTags.forEach(script => {
            if (script.src && !script.src.includes('?v=')) {
                script.src = script.src + '?v=' + version;
            }
        });
    }
    
    // 页面加载时执行
    document.addEventListener('DOMContentLoaded', addCacheBusting);
    
    // 定期检查并更新（每5分钟）
    setInterval(addCacheBusting, 5 * 60 * 1000);
    
    // 监听页面可见性变化，当页面重新获得焦点时更新
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            addCacheBusting();
        }
    });
    
    // 添加强制刷新功能
    window.forceRefresh = function() {
        // 清除所有可能的缓存
        if ('caches' in window) {
            caches.keys().then(function(names) {
                names.forEach(function(name) {
                    caches.delete(name);
                });
            });
        }
        
        // 添加时间戳并重新加载
        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set('t', new Date().getTime());
        window.location.href = currentUrl.toString();
    };
    
    // 添加控制台命令
    console.log('缓存破坏工具已加载。使用 forceRefresh() 强制刷新页面。');
})();