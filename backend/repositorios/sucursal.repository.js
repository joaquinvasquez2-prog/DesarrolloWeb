const Sucursal = require('../modelos/sucursal.model');
async function obtenerTodas() {
    return await Sucursal.find();
}
async function obtenerPorId(id) {
    return await Sucursal.findById(id);
}
module.exports = {
    obtenerTodas,
    obtenerPorId
};