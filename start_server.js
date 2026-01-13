const { spawn } = require('child_process');
const path = require('path');

// 切换到脚本所在目录
process.chdir(path.dirname(__filename));

// 启动HTTP服务器
const server = spawn('python', ['-m', 'http.server', '8000'], {
  stdio: 'inherit',
  shell: true
});

server.on('close', (code) => {
  console.log(`Server process exited with code ${code}`);
});

console.log('Server should be running at http://localhost:8000');