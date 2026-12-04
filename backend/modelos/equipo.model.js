const mongoose = require('mongoose');
const equipoSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    tipo: { type: String, enum: ['Caja', 'Balanza', 'Impresora'], required: true },
    estado: { type: String, enum: ['Funcionando', 'Con falla', 'Fuera de servicio'], default: 'Funcionando', required: true },
    sucursal: { type: mongoose.Schema.Types.ObjectId, ref: 'Sucursal', required: true }
});
equipoSchema.index({ sucursal: 1, nombre: 1 }, { unique: true });
module.exports = mongoose.model('Equipo', equipoSchema, 'equipos');
