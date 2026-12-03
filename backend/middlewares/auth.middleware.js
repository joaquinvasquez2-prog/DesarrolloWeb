const jwt = require('jsonwebtoken');
const usuarioRepository = require('../repositorios/usuario.repository');
async function autenticar(req, res, next) {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token no proporcionado'
        });
    }
    const token = authorization.split(' ')[1];
    let datos;
    try {
        datos = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ['HS256']
        });
    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token invalido o expirado'
        });
    }
    try {
        const usuario = await usuarioRepository.obtenerPorId(
            datos.sub
        );
        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Usuario no encontrado'
            });
        }
        req.usuario = usuario;
        next();
    } catch (error) {
        next(error);
    }
}
module.exports = autenticar;