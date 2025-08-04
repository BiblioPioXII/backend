const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  name: String,
  grade: Number,
  userType: {
    type: String,
    enum: ['Docente', 'Estudiante']
  },
  bookTitle: String,
  bookCode: String,
  startDate: Date,
  endDate: Date,
  status: {
    type: String,
    enum: ['pendiente', 'activo', 'vencido','finalizado'],
    default: 'pendiente'
  }
}, { timestamps: true });

module.exports = mongoose.model('Loan', loanSchema);
