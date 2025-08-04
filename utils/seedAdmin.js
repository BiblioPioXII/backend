const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

const seedAdmin = async () => {
  try {
    const existing = await Admin.findOne({ email: 'bibliotecapio12@smenor.edu.co' });

    if (existing) {
      console.log('👤 Admin ya existe');
      return;
    }

    const hashedPassword = await bcrypt.hash('Biblioteca2025*', 10); 

    const admin = new Admin({
      email: 'bibliotecapio12@smenor.edu.co',
      password: hashedPassword
    });

    await admin.save();
    console.log('✅ Admin creado con éxito');
  } catch (error) {
    console.error('❌ Error al crear admin:', error.message);
  }
};

module.exports = seedAdmin;
