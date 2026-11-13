import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import os from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '15mb' }));

// Ensure data folder exists
const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'db.json');

// Initialize database file
function loadDB() {
  try {
    if (fs.existsSync(DB_PATH)) {
      const content = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error reading db.json:', err);
  }
  return {
    dynamicCodes: {},
    library: []
  };
}

function saveDB(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving db.json:', err);
  }
}

// Find local network IP address so phones on Wi-Fi can scan dynamic codes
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

const LOCAL_IP = getLocalNetworkIP();

// --- Dynamic QR Redirect Route ---
app.get('/r/:id', (req, res) => {
  const { id } = req.params;
  const db = loadDB();
  const code = db.dynamicCodes[id];

  if (!code) {
    return res.status(404).send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <title>QR Code Not Found</title>
        <style>
          body { font-family: system-ui, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #0f172a; color: #f8fafc; }
          .card { text-align: center; padding: 2rem; border-radius: 1rem; background: #1e293b; max-width: 400px; }
          h1 { color: #f43f5e; }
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

  // Keep last 100 logs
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

// Get Server Info & Network IP
app.get('/api/info', (req, res) => {
  res.json({
    localIP: LOCAL_IP,
    port: PORT,
    baseUrl: `http://${LOCAL_IP}:${PORT}`
  });
});

// List all dynamic QR codes
app.get('/api/dynamic', (req, res) => {
  const db = loadDB();
  const list = Object.entries(db.dynamicCodes).map(([id, item]) => ({
    id,
    ...item
  }));
  res.json(list);
});

// Create a new dynamic QR code
app.post('/api/dynamic', (req, res) => {
  const { title, targetUrl, customSlug, design } = req.body;
  if (!targetUrl) {
    return res.status(400).json({ error: 'Target URL is required' });
  }

  const db = loadDB();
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
    shortUrl: `http://${LOCAL_IP}:${PORT}/r/${id}`,
    ...db.dynamicCodes[id]
  });
});

// Update dynamic QR destination URL
app.put('/api/dynamic/:id', (req, res) => {
  const { id } = req.params;
  const { targetUrl, title, design } = req.body;

  const db = loadDB();
  if (!db.dynamicCodes[id]) {
    return res.status(404).json({ error: 'Dynamic QR code not found' });
  }

  if (targetUrl) db.dynamicCodes[id].targetUrl = targetUrl;
  if (title) db.dynamicCodes[id].title = title;
  if (design) db.dynamicCodes[id].design = design;
  db.dynamicCodes[id].updatedAt = new Date().toISOString();

  saveDB(db);
  res.json({ success: true, code: db.dynamicCodes[id] });
});

// Delete dynamic QR code
app.delete('/api/dynamic/:id', (req, res) => {
  const { id } = req.params;
  const db = loadDB();
  if (db.dynamicCodes[id]) {
    delete db.dynamicCodes[id];
    saveDB(db);
  }
  res.json({ success: true });
});

// --- Saved Library API ---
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

// Serve frontend dist if it exists
const distPath = path.join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`=======================================================`);
  console.log(`  QR Studio Pro is running! (QR.io Local Suite)`);
  console.log(`  Local URL:        http://localhost:${PORT}`);
  console.log(`  Network/WiFi URL: http://${LOCAL_IP}:${PORT}`);
  console.log(`=======================================================`);
});
