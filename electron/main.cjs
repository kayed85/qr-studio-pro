const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const { startEmbeddedServer } = require('./server.cjs');

let mainWindow = null;
let runningServer = null;

// Enforce single instance lock
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function buildMenu() {
  const isMac = process.platform === 'darwin';

  const template = [
    ...(isMac ? [{
      label: app.name,
      submenu: [
        { role: 'about', label: 'عن برنامج QR Studio Pro' },
        { type: 'separator' },
        { role: 'services', label: 'الخدمات' },
        { type: 'separator' },
        { role: 'hide', label: 'إخفاء QR Studio Pro' },
        { role: 'hideOthers', label: 'إخفاء التطبيقات الأخرى' },
        { role: 'unhide', label: 'إظهار الكل' },
        { type: 'separator' },
        { role: 'quit', label: 'إنهاء QR Studio Pro' }
      ]
    }] : []),
    {
      label: 'تحرير (Edit)',
      submenu: [
        { role: 'undo', label: 'تراجع (Undo)' },
        { role: 'redo', label: 'إعادة (Redo)' },
        { type: 'separator' },
        { role: 'cut', label: 'قص (Cut)' },
        { role: 'copy', label: 'نسخ (Copy)' },
        { role: 'paste', label: 'لصق (Paste)' },
        { role: 'selectAll', label: 'تحديد الكل (Select All)' }
      ]
    },
    {
      label: 'عرض (View)',
      submenu: [
        { role: 'reload', label: 'تحديث الصفحة' },
        { role: 'forceReload', label: 'تحديث إجباري' },
        { role: 'toggleDevTools', label: 'أدوات المطور (DevTools)' },
        { type: 'separator' },
        { role: 'resetZoom', label: 'الحجم الافتراضي' },
        { role: 'zoomIn', label: 'تكبير' },
        { role: 'zoomOut', label: 'تصغير' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: 'ملء الشاشة' }
      ]
    },
    {
      label: 'نافذة (Window)',
      submenu: [
        { role: 'minimize', label: 'تصغير النافذة' },
        { role: 'zoom', label: 'تكبير النافذة' },
        ...(isMac ? [
          { type: 'separator' },
          { role: 'front', label: 'جلب للواجهة' }
        ] : [
          { role: 'close', label: 'إغلاق' }
        ])
      ]
    },
    {
      label: 'مساعدة (Help)',
      submenu: [
        {
          label: 'مشروع GitHub',
          click: async () => {
            await shell.openExternal('https://github.com/kayed85/qr-studio-pro');
          }
        },
        {
          label: 'مكتبة التصاميم المحلية',
          click: () => {
            const dataDir = app.isPackaged
              ? path.join(app.getPath('userData'), 'data')
              : path.join(__dirname, '..', 'data');
            shell.openPath(dataDir);
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

async function createWindow() {
  const dataDir = app.isPackaged
    ? path.join(app.getPath('userData'), 'data')
    : path.join(__dirname, '..', 'data');

  const initialDbPath = path.join(__dirname, '..', 'data', 'db.json');
  const distPath = path.join(__dirname, '..', 'dist');

  // Start internal backend
  try {
    const { server, port } = await startEmbeddedServer({
      dataDir,
      distPath,
      port: 3001,
      initialDbPath
    });
    runningServer = server;

    mainWindow = new BrowserWindow({
      width: 1360,
      height: 880,
      minWidth: 1040,
      minHeight: 700,
      title: 'QR Studio Pro',
      backgroundColor: '#0f172a',
      titleBarStyle: 'hiddenInset',
      trafficLightPosition: { x: 16, y: 16 },
      show: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true
      }
    });

    buildMenu();

    // Prevent navigation away from the local app
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      // Open external links in default system browser
      if (url.startsWith('http://') || url.startsWith('https://')) {
        shell.openExternal(url);
      }
      return { action: 'deny' };
    });

    await mainWindow.loadURL(`http://localhost:${port}`);

    mainWindow.once('ready-to-show', () => {
      mainWindow.show();
    });

    mainWindow.on('closed', () => {
      mainWindow = null;
    });

  } catch (err) {
    console.error('Failed to start application:', err);
    dialog.showErrorBox('خطأ في تشغيل QR Studio Pro', err.message || String(err));
    app.quit();
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (runningServer) {
    try {
      runningServer.close();
    } catch (e) {
      // Ignore
    }
  }
});
