const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const {
  createFolder,
  uploadImage,
  getFolders,
  getImagesByFolder
} = require('../controllers/galleryController');

const verifyToken = require('../middleware/authMiddleware');

const storage =  multer.memoryStorage();
const upload = multer({ storage });

// 🔒 Rutas protegidas (solo admin)
router.post('/folders', verifyToken, createFolder);
router.post('/images', verifyToken, upload.single('image'), uploadImage);

// ✅ Rutas públicas
router.get('/folders', getFolders);
router.get('/images/:folderId', getImagesByFolder);

module.exports = router;
