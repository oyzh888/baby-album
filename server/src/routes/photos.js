const express = require('express');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const { processPhoto } = require('../services/photoProcessor');
const { groupPhotos } = require('../services/albumGrouper');

const router = express.Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } });

// POST /api/photos/upload
// Body: multipart, field "photos" (array), field "birthDate" (string YYYY-MM-DD)
router.post('/upload', upload.array('photos', 30), async (req, res) => {
  try {
    const { birthDate } = req.body;
    if (!birthDate) return res.status(400).json({ error: 'birthDate required' });

    const birth = new Date(birthDate);
    const processed = await Promise.all(
      req.files.map((f) => processPhoto(f, birth))
    );

    const albums = groupPhotos(processed);
    res.json({ photos: processed, albums });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
