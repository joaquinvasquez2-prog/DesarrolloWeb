function manejarErrores(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }
    const mensaje = error.message;
    if (mensaje === 'Credenciales incorrectas') {
        return res.status(401).json({ mensaje });
    }
    if (
        mensaje === 'No tienes permisos' ||
        mensaje === 'No tienes acceso a esta sucursal' ||
        mensaje === 'El equipo pertenece a otra sucursal'
    ) {
        return res.status(403).json({ mensaje });
    }
    if (
        mensaje === 'El equipo no existe' ||
        mensaje === 'La sucursal no existe' ||
        mensaje === 'El usuario no existe' ||
        mensaje === 'La incidencia no existe'
    ) {
        return res.status(404).json({ mensaje });
    }
    if (
        mensaje === 'El nombre de usuario ya existe' ||
        mensaje === 'La incidencia ya esta resuelta' ||
        error.code === 11000
    ) {
        return res.status(409).json({
            mensaje: error.code === 11000
                ? 'El registro ya existe'
                : mensaje
        });
    }
    if (
        mensaje === 'Estado no valido' ||
        mensaje === 'Rol no valido' ||
        mensaje === 'Contraseña no valida' ||
        mensaje === 'Debes completar todos los campos' ||
        mensaje === 'Debes asignar una sucursal valida' ||
        mensaje === 'Fecha de resolucion no valida'
    ) {
        return res.status(400).json({ mensaje });
    }
    if (
        error.name === 'ValidationError' ||
        error.name === 'CastError' ||
        error.type === 'entity.parse.failed'
    ) {
        return res.status(400).json({
            mensaje: 'Datos no validos'
        });
    }
    console.error(error);
    return res.status(500).json({
        mensaje: 'Error interno del servidor'
    });
}
module.exports = manejarErrores;