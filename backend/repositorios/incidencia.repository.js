const Incidencia = require('../modelos/incidencia.model');
async function obtenerTodas() {
    return await Incidencia.find().populate({
        path: 'equipo',
        populate: { path: 'sucursal' }
    });
}
async function obtenerPorId(id) {
    return await Incidencia.findById(id);
}
async function obtenerPorEquipo(idEquipo) {
    return await Incidencia.find({
        equipo: idEquipo
    });
}
async function obtenerPorEquipos(idsEquipos) {
    return await Incidencia.find({
        equipo: { $in: idsEquipos }
    }).populate('equipo');
}
async function crear(datos) {
    return await Incidencia.create(datos);
}
async function resolver(id, fecharesolucion) {
    const incidencia = await Incidencia.findById(id);
    if (!incidencia) {
        return null;
    }
    incidencia.fecharesolucion = fecharesolucion;
    return await incidencia.save();
}
module.exports = {
    obtenerTodas,
    obtenerPorId,
    obtenerPorEquipo,
    obtenerPorEquipos,
    crear,
    resolver
};