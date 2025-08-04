const express = require('express');
const router = express.Router();
const {
  createBook,
  getAllBooks,
  getBookByCode,
  searchBooks,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');

const verifyToken = require('../middleware/authMiddleware');

// Rutas públicas
router.get('/', getAllBooks);
router.get('/search', searchBooks);
router.get('/:code', getBookByCode);

// Rutas protegidas (solo admin)
router.post('/', verifyToken, createBook);
router.put('/:code', verifyToken, updateBook);
router.delete('/:code', verifyToken, deleteBook);

module.exports = router;
