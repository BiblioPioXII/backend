const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const seedAdmin = require('./utils/seedAdmin');

// Inicializar variables de entorno
dotenv.config();

// Conectar a MongoDB y crear admin si no existe
connectDB().then(seedAdmin);

// Inicializar Express
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Servir PDFs del repositorio
app.use('/repo', express.static(path.join(__dirname, 'uploads/repo')));

// Rutas base (se pueden comentar mientras no estén creadas)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/books', require('./routes/bookRoutes'));
app.use('/api/loans', require('./routes/loanRoutes'));
app.use('/api/repo', require('./routes/repoRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('📚 API Biblioteca PIO XII funcionando');
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend escuchando en el puerto ${PORT}`);
});
