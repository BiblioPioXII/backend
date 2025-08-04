const Book = require('../models/Book');

// Crear nuevo libro
const createBook = async (req, res) => {
  try {
    const newBook = new Book(req.body);
    await newBook.save();
    res.status(201).json(newBook);
  } catch {
    res.status(400).json({ error: 'Error al guardar libro' });
  }
};

// Obtener todos los libros
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch {
    res.status(500).json({ error: 'Error al obtener libros' });
  }
};

// Obtener un libro por código
const getBookByCode = async (req, res) => {
  try {
    const book = await Book.findOne({ code: req.params.code });
    if (!book) return res.status(404).json({ error: 'Libro no encontrado' });
    res.json(book);
  } catch {
    res.status(500).json({ error: 'Error al buscar libro' });
  }
};

// Búsqueda avanzada por género, editorial o título (parámetros opcionales)
const searchBooks = async (req, res) => {
  const { genre, editorial, title } = req.query;

  try {
    const query = {};
    if (genre) query.genre = new RegExp(genre, 'i');
    if (editorial) query.editorial = new RegExp(editorial, 'i');
    if (title) query.title = new RegExp(title, 'i');

    const books = await Book.find(query);
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar libros' });
  }
};

// Actualizar un libro por código
const updateBook = async (req, res) => {
  try {
    const book = await Book.findOneAndUpdate(
      { code: req.params.code },
      req.body,
      { new: true }
    );
    if (!book) return res.status(404).json({ error: 'Libro no encontrado' });
    res.json(book);
  } catch {
    res.status(500).json({ error: 'Error al actualizar libro' });
  }
};

// Eliminar un libro por código
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({ code: req.params.code });
    if (!book) return res.status(404).json({ error: 'Libro no encontrado' });
    res.json({ message: 'Libro eliminado' });
  } catch {
    res.status(500).json({ error: 'Error al eliminar libro' });
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getBookByCode,
  searchBooks,
  updateBook,
  deleteBook,
};
