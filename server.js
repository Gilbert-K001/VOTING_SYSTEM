import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import session from 'express-session';
import multer from 'multer';
import { fileURLToPath } from 'url';

import { createPool } from 'mysql2/promise';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ---------- Middleware ----------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, secure: false },
  })
);

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// Uploaded images
const uploadsDir = path.join(__dirname, 'uploads');
app.use('/uploads', express.static(uploadsDir));

// ---------- Database ----------
const pool = createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'securevote',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// ---------- File upload ----------
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '');
    const filename = `${base}-${Date.now()}${ext}`;
    cb(null, filename);
  },
});

const upload = multer({ storage });

// ---------- Routes: Updates ----------
app.get('/updates', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, description, image, created_at FROM updates ORDER BY id DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error('GET /updates error:', err);
    res.status(500).json({ error: 'Failed to load updates' });
  }
});

app.post('/add-update', upload.single('image'), async (req, res) => {
  try {
    const { title, description } = req.body;
    const file = req.file;

    if (!title || !description || !file) {
      return res.status(400).json({ error: 'title, description, and image are required' });
    }

    const image = file.filename;

    await pool.query(
      'INSERT INTO updates (title, description, image) VALUES (?, ?, ?)',
      [title, description, image]
    );

    res.json({ ok: true });
  } catch (err) {
    console.error('POST /add-update error:', err);
    res.status(500).json({ error: 'Failed to add update' });
  }
});

// ---------- Basic health ----------
app.get('/health', (_req, res) => res.json({ ok: true }));

// ---------- Start ----------
const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`SecureVote server running on http://localhost:${port}`);
});

