const usuarioService = require('../servicios/usuario.service');
async function obtenerTodos(req, res, next) {
    try {
        const usuarios = await usuarioService.obtenerTodos(
            req.usuario
        );
        res.status(200).json(usuarios);
    } catch (error) {
        next(error);
    }
}
async function obtenerPorId(req, res, next) {
    try {
        const usuario = await usuarioService.obtenerPorId(
            req.params.id,
            req.usuario
        );
        res.status(200).json(usuario);
    } catch (error) {
        next(error);
    }
}
async function crear(req, res, next) {
    try {
        const usuario = await usuarioService.crear(
            req.body || {},
            req.usuario
        );
        res.status(201).json(usuario);
    } catch (error) {
        next(error);
    }
}
async function actualizar(req, res, next) {
    try {
        const usuario = await usuarioService.actualizar(
            req.params.id,
            req.body || {},
            req.usuario
        );
        res.status(200).json(usuario);
    } catch (error) {
        next(error);
    }
}
async function eliminar(req, res, next) {
    try {
        const resultado = await usuarioService.eliminar(
            req.params.id,
            req.usuario
        );
        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
}
async function iniciarSesion(req, res, next) {
    try {
        const { usuario, password } = req.body || {};
        const resultado = await usuarioService.iniciarSesion(
            usuario,
            password
        );
        res.status(200).json(resultado);
    } catch (error) {
        next(error);
    }
}
module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,           
    eliminar,
    iniciarSesion
};