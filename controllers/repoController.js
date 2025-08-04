const Repository = require('../models/Repository');

const uploadPDF = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Archivo no recibido' });

    const { title, author } = req.body;

    const newEntry = new Repository({
      title,
      author,
      fileUrl: `/repo/${req.file.filename}`
    });

    await newEntry.save();
    res.status(201).json(newEntry);
  } catch (err) {
    res.status(500).json({ error: 'Error al subir PDF' });
  }
};

const getAllPDFs = async (req, res) => {
  try {
    const list = await Repository.find().sort({ uploadedAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener PDFs' });
  }
};

module.exports = { uploadPDF, getAllPDFs };
