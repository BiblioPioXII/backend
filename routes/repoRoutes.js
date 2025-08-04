const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { uploadPDF, getAllPDFs } = require('../controllers/repoController');
const verifyToken = require('../middleware/authMiddleware'); // ✅ importar middleware

// Carpeta local (si no usas Cloudinary)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = './uploads/repo';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

// 🔒 Protegida
router.post('/', verifyToken, upload.single('file'), uploadPDF);

// ✅ Pública
router.get('/', getAllPDFs);

module.exports = router;
