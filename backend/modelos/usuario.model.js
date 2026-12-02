const mongoose = require('mongoose');
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    usuario: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, select: false },
    rol: { type: String, enum: ['Administrador', 'Encargado', 'Tecnico'], required: true },
    sucursal: { type: mongoose.Schema.Types.ObjectId, ref: 'Sucursal',
        required: function () { return this.rol === 'Encargado'; }, default: null }
});
module.exports = mongoose.model('Usuario', usuarioSchema, 'usuarios');
