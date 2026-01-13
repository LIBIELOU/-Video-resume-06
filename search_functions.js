// 搜索saveVideosToStorage和saveImagesToStorage函数
const fs = require('fs');

const content = fs.readFileSync('script.js', 'utf8');
const lines = content.split('\n');

console.log('搜索saveVideosToStorage函数:');
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('saveVideosToStorage')) {
        console.log(`行 ${i + 1}: ${lines[i]}`);
    }
}

console.log('\n搜索saveImagesToStorage函数:');
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('saveImagesToStorage')) {
        console.log(`行 ${i + 1}: ${lines[i]}`);
    }
}

console.log('\n搜索saveContentData函数:');
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('saveContentData')) {
        console.log(`行 ${i + 1}: ${lines[i]}`);
    }
}