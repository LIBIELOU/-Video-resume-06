// 在浏览器控制台中运行此代码来测试图片点击功能

// 1. 检查openImageModal函数是否存在
console.log('检查openImageModal函数:', typeof openImageModal);

// 2. 测试直接调用openImageModal函数
if (typeof openImageModal === 'function') {
    console.log('测试直接调用openImageModal...');
    openImageModal('https://picsum.photos/seed/test/800/600.jpg', '测试图片', '这是一个测试图片');
} else {
    console.error('openImageModal函数不存在');
}

// 3. 检查当前页面的图片元素
const images = document.querySelectorAll('.category-photography .aigc-grid .portfolio-item img, .category-animation .aigc-grid .portfolio-item img');
console.log('找到的图片元素数量:', images.length);

// 4. 为每个图片添加点击事件监听器（如果还没有的话）
images.forEach((img, index) => {
    console.log(`图片 ${index + 1}:`, img.src, img.alt);
    
    // 检查是否已有事件监听器
    const hasClickListener = img.getAttribute('data-has-click-listener');
    if (!hasClickListener) {
        console.log(`为图片 ${index + 1} 添加点击事件监听器...`);
        
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            e.preventDefault();
            console.log(`图片 ${index + 1} 被点击!`);
            
            // 获取图片信息
            const title = img.alt || '图片';
            const description = '这是一个测试图片';
            
            // 调用openImageModal
            if (typeof openImageModal === 'function') {
                openImageModal(img.src, title, description);
            } else {
                console.error('openImageModal函数不存在');
            }
        });
        
        // 标记已添加事件监听器
        img.setAttribute('data-has-click-listener', 'true');
    } else {
        console.log(`图片 ${index + 1} 已有点击事件监听器`);
    }
});

// 5. 检查CSS样式
images.forEach((img, index) => {
    const computedStyle = window.getComputedStyle(img);
    console.log(`图片 ${index + 1} CSS样式:`, {
        pointerEvents: computedStyle.pointerEvents,
        cursor: computedStyle.cursor,
        zIndex: computedStyle.zIndex,
        position: computedStyle.position
    });
    
    // 检查父元素样式
    const parent = img.parentElement;
    const parentStyle = window.getComputedStyle(parent);
    console.log(`图片 ${index + 1} 父元素CSS样式:`, {
        pointerEvents: parentStyle.pointerEvents,
        zIndex: parentStyle.zIndex,
        position: parentStyle.position
    });
});

console.log('测试代码执行完成，请点击图片测试功能');