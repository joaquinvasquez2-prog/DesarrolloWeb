const mongoose = require('mongoose');
const incidenciaSchema = new mongoose.Schema({
    equipo: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipo', required: true },
    descripcion: { type: String, required: true, trim: true },
    fechareporte: { type: Date, required: true, default: Date.now },
    fecharesolucion: { type: Date, default: null, validate: {
        validator: function (fecha) {
            return fecha == null || fecha >= this.fechareporte;
        }, message: 'La resolución no puede ser anterior al reporte'
    }},
});
module.exports = mongoose.model('Incidencia', incidenciaSchema, 'incidencias');
