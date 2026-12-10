const { app, BrowserWindow } = require('electron/main')
const path = require('node:path')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    show: false,
    backgroundColor: '#73c623',
    icon: path.join(__dirname, 'images', 'icon.png'),
  })
  
  win.once('ready-to-show', () => win.show())

  win.loadURL('https://sprout.spot')
}

app.whenReady().then(() => {
  createWindow()
  })

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

