const Equipo = require('../modelos/equipo.model');
async function obtenerTodos() {
    return await Equipo.find().populate('sucursal');
}
async function obtenerPorId(id) {
    return await Equipo.findById(id);
}
async function obtenerPorSucursal(idSucursal) {
    return await Equipo.find({
        sucursal: idSucursal
    });
}
async function actualizarEstado(id, estado) {
    return await Equipo.findByIdAndUpdate(
        id,
        { estado: estado },
        { new: true, runValidators: true }
    );
}
module.exports = {
    obtenerTodos,
    obtenerPorId,
    obtenerPorSucursal,
    actualizarEstado
};