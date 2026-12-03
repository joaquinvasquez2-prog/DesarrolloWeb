const sucursalRepository = require('../repositorios/sucursal.repository');
const equipoRepository = require('../repositorios/equipo.repository');
const incidenciaRepository = require('../repositorios/incidencia.repository');
async function obtenerTodas(usuario) {
    if (usuario.rol !== 'Tecnico') {
        throw new Error('No tienes permisos');
    }
    const sucursales = await sucursalRepository.obtenerTodas();
    const resultado = [];
    for (const sucursal of sucursales) {
        const equipos = await equipoRepository.obtenerPorSucursal(
            sucursal._id
        );
        const incidencias = await incidenciaRepository.obtenerPorEquipos(
            equipos.map(equipo => equipo._id)
        );
        resultado.push({
            _id: sucursal._id,
            nombre: sucursal.nombre,
            totalEquipos: equipos.length,

            funcionando: equipos.filter(
                e => e.estado === 'Funcionando'
            ).length,

            conFalla: equipos.filter(
                e => e.estado === 'Con falla'
            ).length,

            fueraDeServicio: equipos.filter(
                e => e.estado === 'Fuera de servicio'
            ).length,

            incidenciasPendientes: incidencias.filter(
                i => i.fecharesolucion === null
            ).length
        });
    }
    return resultado;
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
async function listarParaAsignacion(usuario) {
    if (usuario.rol !== 'Administrador') {
        throw new Error('No tienes permisos');
    }

    return await sucursalRepository.obtenerTodas();
}
module.exports = {
    obtenerTodas,
    obtenerPorId,
    listarParaAsignacion
};