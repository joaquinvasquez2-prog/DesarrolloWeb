const sucursalService = require('../servicios/sucursal.service');
async function obtenerTodas(req, res, next) {
    try {
        const sucursales = await sucursalService.obtenerTodas(
            req.usuario
        );
        res.status(200).json(sucursales);
    } catch (error) {
        next(error);
    }
}
async function obtenerPorId(req, res, next) {
    try {
        const sucursal = await sucursalService.obtenerPorId(
            req.params.id,
            req.usuario
        );
        res.status(200).json(sucursal);
    } catch (error) {
        next(error);
    }
}
async function listarParaAsignacion(req, res, next) {
    try {
        const sucursales = await sucursalService.listarParaAsignacion(
            req.usuario
        );
        res.status(200).json(sucursales);
    } catch (error) {
        next(error);
    }
}
module.exports = {
    obtenerTodas,
    obtenerPorId,
    listarParaAsignacion
};