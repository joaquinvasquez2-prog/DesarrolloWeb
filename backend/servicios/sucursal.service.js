const sucursalRepository = require('../repositorios/sucursal.repository');
async function obtenerTodas(usuario) {
    if (usuario.rol !== 'Tecnico') {
        throw new Error('No tienes permisos');
    }
    return await sucursalRepository.obtenerTodas();
}
async function obtenerPorId(id, usuario) {
    if (usuario.rol !== 'Tecnico') {
        throw new Error('No tienes permisos');
    }
    const sucursal = await sucursalRepository.obtenerPorId(id);

    if (!sucursal) {
        throw new Error('La sucursal no existe');
    }
    return sucursal;
}
module.exports = {
    obtenerTodas,
    obtenerPorId
};