// 播放视频模态框函数
function playVideoInModal(videoUrl, title, description) {
    const videoTitle = document.getElementById('videoTitle');
    const videoDescription = document.getElementById('videoDescription');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoDuration = document.getElementById('videoDuration');
    const videoYear = document.getElementById('videoYear');
    const downloadBtn = document.getElementById('downloadBtn');
    const shareBtn = document.getElementById('shareBtn');
    
    // 设置内容
    if (videoTitle) videoTitle.textContent = title;
    if (videoDescription) videoDescription.textContent = description;
    
    // 设置视频源
    videoPlayer.src = videoUrl;
    videoPlayer.load();
    
    // 添加视频元数据加载事件，自动调整视频尺寸
    videoPlayer.addEventListener('loadedmetadata', function() {
        const videoAspectRatio = videoPlayer.videoWidth / videoPlayer.videoHeight;
        const windowAspectRatio = window.innerWidth / window.innerHeight;
        
        // 根据视频和窗口的长宽比调整视频样式
        if (videoAspectRatio > windowAspectRatio) {
            // 视频更宽，以宽度为准
            videoPlayer.style.width = '100vw';
            videoPlayer.style.height = 'auto';
        } else {
            // 视频更高，以高度为准
            videoPlayer.style.width = 'auto';
            videoPlayer.style.height = '100vh';
        }
        
        // 确保视频居中
        videoPlayer.style.position = 'absolute';
        videoPlayer.style.top = '50%';
        videoPlayer.style.left = '50%';
        videoPlayer.style.transform = 'translate(-50%, -50%)';
    });
    
    // 设置下载按钮
    if (downloadBtn) {
        downloadBtn.onclick = () => {
            const link = document.createElement('a');
            link.href = videoUrl;
            link.download = `${title}.mp4`;
            link.click();
        };
    }
    
    // 设置分享按钮
    if (shareBtn) {
        shareBtn.onclick = () => {
            if (navigator.share) {
                navigator.share({
                    title: title,
                    text: description,
                    url: window.location.href
                });
            } else {
                // 复制链接到剪贴板
                navigator.clipboard.writeText(window.location.href);
                showNotification('链接已复制到剪贴板');
            }
        };
    }
    
    // 显示模态框
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// 关闭视频模态框函数
function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const videoPlayer = document.getElementById('videoPlayer');
    
    if (modal) {
        modal.style.display = 'none';
    }
    
    if (videoPlayer) {
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
    }
    
    document.body.style.overflow = 'auto';
}