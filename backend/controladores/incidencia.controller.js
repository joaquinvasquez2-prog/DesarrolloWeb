const incidenciaService = require('../servicios/incidencia.service');
async function obtenerTodas(req, res, next) {
    try {
        const incidencias = await incidenciaService.obtenerTodas(
            req.usuario
        );
        res.status(200).json(incidencias);
    } catch (error) {
        next(error);
    }
}
async function obtenerPorSucursal(req, res, next) {
    try {
        const incidencias = await incidenciaService.obtenerPorSucursal(
            req.params.idSucursal,
            req.usuario
        );
        res.status(200).json(incidencias);
    } catch (error) {
        next(error);
    }
}
async function crear(req, res, next) {
    try {
        const incidencia = await incidenciaService.crear(
            req.body || {},
            req.usuario
        );
        res.status(201).json(incidencia);
    } catch (error) {
        next(error);
    }
}
async function resolver(req, res, next) {
    try {
        const incidencia = await incidenciaService.resolver(
            req.params.id,
            req.usuario
        );
        res.status(200).json(incidencia);
    } catch (error) {
        next(error);
    }
}
module.exports = {
    obtenerTodas,
    obtenerPorSucursal,
    crear,
    resolver
};