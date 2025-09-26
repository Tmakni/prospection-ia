import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateMessage } from './utils/generateMessage.js';

const app = express();
app.use(cors());
app.use(express.json());

// Résolution de chemins en ESM (import/export)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servir le dossier public/ (front)
app.use(express.static(path.join(__dirname, '..', 'public')));

// API: POST /api/generate  -> génère un message
app.post('/api/generate', (req, res) => {
  try {
    const { name, company } = req.body || {};
    const message = generateMessage({ name, company });
    res.json({ ok: true, message });
  } catch (e) {
    res.status(400).json({ ok: false, error: e.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Prospection IA -> http://localhost:${PORT}`);
});
