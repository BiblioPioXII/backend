const Loan = require("../models/Loan");
const Book = require("../models/Book");
const dayjs = require("dayjs");

const createLoanRequest = async (req, res) => {
  try {
    const newLoan = new Loan(req.body);
    await newLoan.save();
    res.status(201).json(newLoan);
  } catch (err) {
    res.status(500).json({ error: "Error al crear solicitud de préstamo" });
  }
};

const getLoanRequests = async (req, res) => {
  try {
    const loans = await Loan.find({ status: "pendiente" });
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener solicitudes" });
  }
};

const approveLoan = async (req, res) => {
  const { bookCode } = req.body;
  const { loanId } = req.params;

  try {
    const book = await Book.findOne({ code: bookCode });
    if (!book || book.status !== 'disponible') {
      return res.status(400).json({ error: 'Libro no disponible' });
    }

    await Loan.findByIdAndUpdate(loanId, { status: 'activo' });
    await Book.findByIdAndUpdate(book._id, { status: 'prestado' });

    res.json({ message: 'Préstamo aprobado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al aprobar préstamo' });
  }
};

const getActiveLoans = async (req, res) => {
  try {
    const loans = await Loan.find({ status: "activo" });
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener préstamos activos" });
  }
};

const finishLoan = async (req, res) => {
  try {
    const loanId = req.params.id;

    // Buscar el préstamo
    const loan = await Loan.findById(loanId);
    if (!loan) {
      return res.status(404).json({ error: 'Préstamo no encontrado' });
    }

    // Cambiar estado del préstamo
    loan.status = 'finalizado';
    await loan.save();

    // Cambiar estado del libro
    const book = await Book.findOne({ code: loan.bookCode });
    if (book) {
      book.status = 'disponible';
      await book.save();
    }

    res.json({ message: 'Préstamo finalizado y libro actualizado' });
  } catch (error) {
    console.error('Error al finalizar préstamo:', error);
    res.status(500).json({ error: 'Error al finalizar préstamo' });
  }
};

const getExpiredLoans = async (req, res) => {
  try {
    const today = new Date();
    const expired = await Loan.find({
      status: "activo",
      endDate: { $lt: today },
    });

    // Opcional: actualizar a "vencido"
    for (const loan of expired) {
      loan.status = "vencido";
      await loan.save();
    }

    res.json(expired);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener préstamos vencidos" });
  }
};

module.exports = {
  createLoanRequest,
  getLoanRequests,
  approveLoan,
  getActiveLoans,
  finishLoan,
  getExpiredLoans,
};
