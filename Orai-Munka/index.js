import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import cors from 'cors';

// Express alkalmazás
const app = express();
const PORT = 3000;

// A fájl tárolás beállítása (multer)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Ellenőrizzük, hogy létezik-e az uploads mappa, ha nem, létrehozzuk
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir); // Ide kerülnek a fájlok
  },
  filename: (req, file, cb) => {
    // Egyedi fájlnév generálása időbélyeggel
    cb(null, Date.now() + path.extname(file.originalname)); // Például: 1627478834567.jpg
  }
});

// Multer konfigurálás
const upload = multer({ storage });

// CORS beállítás (bármely domain hozzáférhet az API-hoz)
app.use(cors());

// Statikus fájlkiszolgálás az uploads mappából
app.use('/uploads', express.static('uploads'));

// 1️⃣ Fájl feltöltés
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  // Válasz JSON-ban, a fájl elérési útjával
  res.json({
    message: 'File uploaded successfully',
    file: {
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`
    }
  });
});

// 2️⃣ Feltöltött fájlok lekérdezése
app.get('/files', (req, res) => {
  const uploadDir = 'uploads/';

  // Fájlok listázása az uploads mappában
  fs.readdir(uploadDir, (err, files) => {
    if (err) {
      return res.status(500).json({ message: 'Error reading files' });
    }

    const fileList = files.map(file => ({
      filename: file,
      path: `/uploads/${file}` // A fájl URL-je
    }));

    res.json(fileList); // JSON formátumban
  });
});

// Szerver indítása
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});