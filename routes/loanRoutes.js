const express = require('express');
const router = express.Router();
const {
  createLoanRequest,
  getLoanRequests,
  approveLoan,
  getActiveLoans,
  finishLoan,
  getExpiredLoans
} = require('../controllers/loanController');

const verifyToken = require('../middleware/authMiddleware');

// Ruta pública: solicitud de préstamo
router.post('/', createLoanRequest);

// Rutas protegidas (solo admin)
router.get('/requests', verifyToken, getLoanRequests);
router.put('/approve/:loanId', verifyToken, approveLoan); 
router.get('/active', verifyToken, getActiveLoans);
router.put('/finish/:id', verifyToken, finishLoan);
router.get('/expired', verifyToken, getExpiredLoans);

module.exports = router;
