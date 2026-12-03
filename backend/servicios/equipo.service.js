const equipoRepository = require('../repositorios/equipo.repository');
async function obtenerTodos(usuario) {
    if (usuario.rol === 'Tecnico') {
        return await equipoRepository.obtenerTodos();
    }
    if (usuario.rol === 'Encargado') {
        return await equipoRepository.obtenerPorSucursal(
            usuario.sucursal
        );
    }
    throw new Error('No tienes permisos');
}
async function obtenerPorId(id, usuario) {
    if (usuario.rol !== 'Tecnico' &&
        usuario.rol !== 'Encargado') {
        throw new Error('No tienes permisos');
    }
    const equipo = await equipoRepository.obtenerPorId(id);
    if (!equipo) {
        throw new Error('El equipo no existe');
    }
    if (usuario.rol === 'Encargado' &&
        String(equipo.sucursal) !== String(usuario.sucursal)) {
        throw new Error('El equipo pertenece a otra sucursal');
    }
    return equipo;
}
async function obtenerPorSucursal(idSucursal, usuario) {
    if (usuario.rol === 'Encargado') {
        if (String(usuario.sucursal) !== String(idSucursal)) {
            throw new Error('No tienes acceso a esta sucursal');
        }
    } else if (usuario.rol !== 'Tecnico') {
        throw new Error('No tienes permisos');
    }
    return await equipoRepository.obtenerPorSucursal(idSucursal);
}
async function actualizarEstado(id, estado, usuario) {
    if (usuario.rol !== 'Tecnico') {
        throw new Error('No tienes permisos');
    }
    const estados = [
        'Funcionando',
        'Con falla',
        'Fuera de servicio'
    ];
    if (!estadosValidos.includes(estado)) {
        throw new Error('Estado no valido');
    }
    const equipo = await equipoRepository.actualizarEstado(
        id,
        estado
    );
    if (!equipo) {
        throw new Error('El equipo no existe');
    }
    return equipo;
}
module.exports = {
    obtenerTodos,
    obtenerPorId,
    obtenerPorSucursal,
    actualizarEstado
};