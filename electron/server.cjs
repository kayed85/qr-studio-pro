const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const os = require('os');

function getLocalNetworkIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

function startEmbeddedServer({ dataDir, distPath, port = 3001, initialDbPath = null }) {
  const app = express();
  const LOCAL_IP = getLocalNetworkIP();

  // Ensure data folder exists
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const DB_PATH = path.join(dataDir, 'db.json');

  // Seed DB if it doesn't exist but an initial one was provided
  if (!fs.existsSync(DB_PATH) && initialDbPath && fs.existsSync(initialDbPath)) {
    try {
      fs.copyFileSync(initialDbPath, DB_PATH);
    } catch (e) {
      console.warn('Could not copy initial db:', e);
    }
  }

  function loadDB() {
    try {
      if (fs.existsSync(DB_PATH)) {
        const content = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(content);
      }
    } catch (err) {
      console.error('Error reading db.json:', err);
    }
    return { dynamicCodes: {}, library: [] };
  }

  function saveDB(data) {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error saving db.json:', err);
    }
  }

  app.use(cors());
  app.use(express.json({ limit: '15mb' }));

  // --- Dynamic QR Redirect Route ---
  app.get('/r/:id', (req, res) => {
    const { id } = req.params;
    const db = loadDB();
    const code = db.dynamicCodes ? db.dynamicCodes[id] : null;

    if (!code) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="utf-8">
          <title>QR Code Not Found</title>
          <style>
            body { font-family: system-ui, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #0f172a; color: #f8fafc; }
            .card { text-align: center; padding: 2rem; border-radius: 1rem; background: #1e293b; max-width: 400px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
            h1 { color: #f43f5e; margin-bottom: 0.5rem; }
            p { color: #94a3b8; }
          </style>
        </head>
        <body>
          <div class="card">
            <h1>404</h1>
            <p>This dynamic QR code does not exist or has expired.</p>
          </div>
        </body>
        </html>
      `);
    }

    // Parse User-Agent
    const ua = req.headers['user-agent'] || 'Unknown';
    let device = 'Desktop';
    if (/android/i.test(ua)) device = 'Android';
    else if (/iphone|ipad|ipod/i.test(ua)) device = 'iOS';
    else if (/mobile/i.test(ua)) device = 'Mobile';

    let browser = 'Other';
    if (/chrome|crios/i.test(ua)) browser = 'Chrome';
    else if (/safari/i.test(ua)) browser = 'Safari';
    else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
    else if (/edge|edg/i.test(ua)) browser = 'Edge';

    // Record scan
    code.scans = (code.scans || 0) + 1;
    if (!code.scanLogs) code.scanLogs = [];

    code.scanLogs.unshift({
      timestamp: new Date().toISOString(),
      ip: req.ip || req.socket.remoteAddress || '127.0.0.1',
      device,
      browser,
      userAgent: ua
    });

    if (code.scanLogs.length > 100) {
      code.scanLogs = code.scanLogs.slice(0, 100);
    }

    saveDB(db);

    let target = code.targetUrl.trim();
    if (!/^https?:\/\//i.test(target)) {
      target = 'https://' + target;
    }
    return res.redirect(302, target);
  });

  // --- API Endpoints ---
  app.get('/api/info', (req, res) => {
    res.json({
      localIP: LOCAL_IP,
      port,
      baseUrl: `http://${LOCAL_IP}:${port}`
    });
  });

  app.get('/api/dynamic', (req, res) => {
    const db = loadDB();
    const list = Object.entries(db.dynamicCodes || {}).map(([id, item]) => ({
      id,
      ...item
    }));
    res.json(list);
  });

  app.post('/api/dynamic', (req, res) => {
    const { title, targetUrl, customSlug, design } = req.body;
    if (!targetUrl) {
      return res.status(400).json({ error: 'Target URL is required' });
    }

    const db = loadDB();
    if (!db.dynamicCodes) db.dynamicCodes = {};

    const id = customSlug && /^[a-zA-Z0-9_-]+$/.test(customSlug)
      ? customSlug
      : Math.random().toString(36).substring(2, 8);

    if (db.dynamicCodes[id]) {
      return res.status(409).json({ error: 'This slug is already taken' });
    }

    db.dynamicCodes[id] = {
      title: title || `Dynamic Code ${id}`,
      targetUrl,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      scans: 0,
      scanLogs: [],
      design: design || null
    };

    saveDB(db);

    res.json({
      id,
      shortUrl: `http://${LOCAL_IP}:${port}/r/${id}`,
      ...db.dynamicCodes[id]
    });
  });

  app.put('/api/dynamic/:id', (req, res) => {
    const { id } = req.params;
    const { targetUrl, title, design } = req.body;

    const db = loadDB();
    if (!db.dynamicCodes || !db.dynamicCodes[id]) {
      return res.status(404).json({ error: 'Dynamic QR code not found' });
    }

    if (targetUrl) db.dynamicCodes[id].targetUrl = targetUrl;
    if (title) db.dynamicCodes[id].title = title;
    if (design) db.dynamicCodes[id].design = design;
    db.dynamicCodes[id].updatedAt = new Date().toISOString();

    saveDB(db);
    res.json({ success: true, code: db.dynamicCodes[id] });
  });

  app.delete('/api/dynamic/:id', (req, res) => {
    const { id } = req.params;
    const db = loadDB();
    if (db.dynamicCodes && db.dynamicCodes[id]) {
      delete db.dynamicCodes[id];
      saveDB(db);
    }
    res.json({ success: true });
  });

  app.get('/api/library', (req, res) => {
    const db = loadDB();
    res.json(db.library || []);
  });

  app.post('/api/library', (req, res) => {
    const item = req.body;
    const db = loadDB();
    if (!db.library) db.library = [];

    const newItem = {
      ...item,
      id: item.id || Date.now().toString(),
      title: item.title || 'Untitled QR',
      type: item.type || 'url',
      data: item.data || {},
      design: item.design || {},
      frameConfig: item.frameConfig || { type: 'none', text: 'امسح الكود بالكاميرا', bgColor: '#000000', textColor: '#ffffff' },
      isDynamic: Boolean(item.isDynamic),
      dynamicId: item.dynamicId || null,
      createdAt: item.createdAt || new Date().toISOString()
    };

    db.library.unshift(newItem);
    saveDB(db);
    res.json(newItem);
  });

  app.delete('/api/library/:id', (req, res) => {
    const { id } = req.params;
    const db = loadDB();
    if (db.library) {
      db.library = db.library.filter(x => x.id !== id);
      saveDB(db);
    }
    res.json({ success: true });
  });

  // Serve frontend files
  if (distPath && fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.use((req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  return new Promise((resolve, reject) => {
    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`[Embedded Express] QR Studio Pro running on port ${port} (IP: ${LOCAL_IP})`);
      resolve({ app, server, port, localIP: LOCAL_IP });
    });
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.warn(`Port ${port} in use, trying next port...`);
        // Retry with next port
        startEmbeddedServer({ dataDir, distPath, port: port + 1, initialDbPath })
          .then(resolve)
          .catch(reject);
      } else {
        reject(err);
      }
    });
  });
}

module.exports = { startEmbeddedServer };
