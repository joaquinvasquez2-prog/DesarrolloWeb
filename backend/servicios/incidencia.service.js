const incidenciaRepository = require('../repositorios/incidentia.repository');
const equipoRepository = require('../repositorios/equipo.repository');
async function obtenerTodas(usuario) {
    if (usuario.rol === 'Tecnico') {
        return await incidenciaRepository.obtenerTodas();
    }
    if (usuario.rol === 'Encargado') {
        const equipos = await equipoRepository.obtenerPorSucursal(
            usuario.sucursal
        );

        const idsEquipos = equipos.map(
            equipo => equipo._id
        );

        return await incidenciaRepository.obtenerPorEquipos(
            idsEquipos
        );
    }
    throw new Error('No tienes permisos');
}
async function obtenerPorSucursal(idSucursal, usuario) {
    if (usuario.rol === 'Encargado') {
        if (String(usuario.sucursal) !== String(idSucursal)) {
            throw new Error('No tienes acceso a esta sucursal');
        }
    } else if (usuario.rol !== 'Tecnico') {
        throw new Error('No tienes permisos');
    }
    const equipos = await equipoRepository.obtenerPorSucursal(
        idSucursal
    );
    const idsEquipos = equipos.map(equipo => equipo._id);

    return await incidenciaRepository.obtenerPorEquipos(
        idsEquipos
    );
}
async function crear(datos, usuario) {
    if (usuario.rol !== 'Encargado') {
        throw new Error('No tienes permisos');
    }
    if (!datos.equipo ||
        typeof datos.descripcion !== 'string' ||
        datos.descripcion.trim() === '') {
        throw new Error('Debes completar todos los campos');
    }
    const equipo = await equipoRepository.obtenerPorId(
        datos.equipo
    );
    if (!equipo) {
        throw new Error('El equipo no existe');
    }
    if (String(equipo.sucursal) !== String(usuario.sucursal)) {
        throw new Error('El equipo pertenece a otra sucursal');
    }
    const incidencia = await incidenciaRepository.crear({
        equipo: equipo._id,
        descripcion: datos.descripcion.trim(),
        fechareporte: new Date(),
        fecharesolucion: null
    });

    if (equipo.estado === 'Funcionando') {
        await equipoRepository.actualizarEstado(
            equipo._id,
            'Con falla'
        );
    }
    return incidencia;
}
async function resolver(id, usuario) {
    if (usuario.rol !== 'Tecnico') {
        throw new Error('No tienes permisos');
    }
    const incidencia = await incidenciaRepository.obtenerPorId(id);
    if (!incidencia) {
        throw new Error('La incidencia no existe');
    }
    if (incidencia.fecharesolucion !== null) {
        throw new Error('La incidencia ya esta resuelta');
    }
    const fecharesolucion = new Date();

    if (fecharesolucion < incidencia.fechareporte) {
        throw new Error('Fecha de resolucion no valida');
    }

    return await incidenciaRepository.resolver(
        id,
        fecharesolucion
    );
}
module.exports = {
    obtenerTodas,
    obtenerPorSucursal,
    crear,
    resolver
};