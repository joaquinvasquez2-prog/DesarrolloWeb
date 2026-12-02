const mongoose = require('mongoose');
const sucursalSchema = new mongoose.Schema({
    nombre: { type: String, required: true, unique: true, trim: true }
});
module.exports = mongoose.model('Sucursal', sucursalSchema, 'sucursales');
