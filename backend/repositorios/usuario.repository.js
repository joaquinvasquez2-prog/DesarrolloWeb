const Usuario = require('../modelos/usuario.model');
async function obtenerTodos() {
    return await Usuario.find().populate('sucursal');
}
async function obtenerPorId(id) {
    return await Usuario.findById(id);
}
async function obtenerPorUsuario(usuario) {
    return await Usuario.findOne({
        usuario: usuario
    }).select('+password');
}
async function crear(datos) {
    const usuario = await Usuario.create(datos);
    return await Usuario.findById(usuario._id);
}
async function actualizar(id, datos) {
    const usuario = await Usuario.findById(id);
    if (!usuario) {
        return null;
    }
    usuario.set(datos);
    await usuario.save();
    return await Usuario.findById(id);
}
async function eliminar(id) {
    return await Usuario.findByIdAndDelete(id);
}
module.exports = {
    obtenerTodos,
    obtenerPorId,
    obtenerPorUsuario,
    crear,
    actualizar,
    eliminar
};