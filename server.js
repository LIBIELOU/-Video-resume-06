const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8000;

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff': 'application/font-woff',
  '.ttf': 'application/font-ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'application/font-otf',
  '.wasm': 'application/wasm'
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;
  
  // 处理API请求
  if (pathname === '/api/save-resume') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        // 保存简历内容到文件
        fs.writeFileSync(path.join(__dirname, 'resume-data.json'), body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '保存失败' }));
      }
    });
    return;
  }
  
  // 处理获取简历内容的API请求
  if (pathname === '/api/get-resume') {
    try {
      const resumeData = fs.readFileSync(path.join(__dirname, 'resume-data.json'), 'utf8');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(resumeData);
    } catch (error) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: '未找到简历数据' }));
    }
    return;
  }
  
  // 处理获取内容时间戳的API请求
  if (pathname === '/api/get-content-timestamp') {
    try {
      const stats = fs.statSync(path.join(__dirname, 'resume-data.json'));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ timestamp: stats.mtime.getTime() }));
    } catch (error) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ timestamp: Date.now() }));
    }
    return;
  }
  
  // 如果是根路径，返回index.html
  if (pathname === '/') {
    pathname = '/index.html';
  }
  
  const ext = path.parse(pathname).ext;
  const mimeType = mimeTypes[ext] || 'application/octet-stream';
  
  // 设置缓存控制头，防止内容缓存
  const cacheControl = ext === '.html' || ext === '.js' || ext === '.css' 
    ? 'no-cache, no-store, must-revalidate' 
    : 'public, max-age=3600';
  
  fs.readFile(path.join(__dirname, pathname), (err, data) => {
    if (err) {
      res.writeHead(404, { 
        'Content-Type': 'text/html',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      });
      res.end('<h1>404 Not Found</h1>');
    } else {
      res.writeHead(200, { 
        'Content-Type': mimeType,
        'Cache-Control': cacheControl,
        'Expires': '0',
        'Pragma': 'no-cache'
      });
      res.end(data);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});