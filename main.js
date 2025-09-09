const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: 'icon.ico'  // 确保文件名与实际图标文件一致
  });
  
  win.loadFile('爱博网址导航完美版.html');
}

app.whenReady().then(createWindow);
