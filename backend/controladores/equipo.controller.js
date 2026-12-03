const equipoService = require('../servicios/equipo.service');
async function obtenerTodos(req, res, next) {
    try {
        const equipos = await equipoService.obtenerTodos(
            req.usuario
        );
        res.status(200).json(equipos);
    } catch (error) {
        next(error);
    }
}
async function obtenerPorId(req, res, next) {
    try {
        const equipo = await equipoService.obtenerPorId(
            req.params.id,
            req.usuario
        );
        res.status(200).json(equipo);
    } catch (error) {
        next(error);
    }
}
async function obtenerPorSucursal(req, res, next) {
    try {
        const equipos = await equipoService.obtenerPorSucursal(
            req.params.idSucursal,
            req.usuario
        );
        res.status(200).json(equipos);
    } catch (error) {
        next(error);
    }
}
async function actualizarEstado(req, res, next) {
    try {
        const equipo = await equipoService.actualizarEstado(
            req.params.id,
            (req.body || {}).estado,
            req.usuario
        );
        res.status(200).json(equipo);
    } catch (error) {
        next(error);
    }
}
module.exports = {
    obtenerTodos,
    obtenerPorId,
    obtenerPorSucursal,
    actualizarEstado
};