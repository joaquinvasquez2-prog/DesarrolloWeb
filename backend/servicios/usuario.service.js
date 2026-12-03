const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const usuarioRepository = require('../repositorios/usuario.repository');
const sucursalRepository = require('../repositorios/sucursal.repository');
function validarAdministrador(usuario) {
    if (usuario.rol !== 'Administrador') {
        throw new Error('No tienes permisos');
    }
}
async function validarDatos(datos) {
    const rolesValidos = [
        'Administrador',
        'Encargado',
        'Tecnico'
    ];
    if (typeof datos.nombre !== 'string' ||
        datos.nombre.trim() === '' ||
        typeof datos.usuario !== 'string' ||
        datos.usuario.trim() === '') {
        throw new Error('Debes completar todos los campos');
    }
    if (!rolesValidos.includes(datos.rol)) {
        throw new Error('Rol no valido');
    }
    if (datos.rol === 'Encargado') {
        if (!mongoose.isObjectIdOrHexString(datos.sucursal)) {
            throw new Error('Debes asignar una sucursal valida');
        }
        const sucursal = await sucursalRepository.obtenerPorId(
            datos.sucursal
        );
        if (!sucursal) {
            throw new Error('La sucursal no existe');
        }
    }
}
async function obtenerTodos(usuario) {
    validarAdministrador(usuario);
    return await usuarioRepository.obtenerTodos();
}
async function obtenerPorId(id, usuario) {
    validarAdministrador(usuario);
    const resultado = await usuarioRepository.obtenerPorId(id);
    if (!resultado) {
        throw new Error('El usuario no existe');
    }
    return resultado;
}
async function crear(datos, usuario) {
    validarAdministrador(usuario);
    await validarDatos(datos);
    if (typeof datos.password !== 'string' ||
        datos.password.length < 8 ||
        Buffer.byteLength(datos.password, 'utf8') > 72) {
        throw new Error('Contraseña no valida');
    }
    const existente = await usuarioRepository.obtenerPorUsuario(
        datos.usuario.trim()
    );
    if (existente) {
        throw new Error('El nombre de usuario ya existe');
    }
    const passwordHash = await bcrypt.hash(datos.password, 10);
    return await usuarioRepository.crear({
        nombre: datos.nombre.trim(),
        usuario: datos.usuario.trim(),
        password: passwordHash,
        rol: datos.rol,
        sucursal: datos.rol === 'Encargado'
            ? datos.sucursal
            : null
    });
}
async function actualizar(id, datos, usuario) {
    validarAdministrador(usuario);
    const existente = await usuarioRepository.obtenerPorId(id);
    if (!existente) {
        throw new Error('El usuario no existe');
    }
    const cambios = {
        nombre: datos.nombre ?? existente.nombre,
        usuario: datos.usuario ?? existente.usuario,
        rol: datos.rol ?? existente.rol,
        sucursal: datos.sucursal !== undefined
            ? datos.sucursal
            : existente.sucursal
    };
    await validarDatos(cambios);
    cambios.nombre = cambios.nombre.trim();
    cambios.usuario = cambios.usuario.trim();
    const repetido = await usuarioRepository.obtenerPorUsuario(
        cambios.usuario
    );
    if (repetido && String(repetido._id) !== String(id)) {
        throw new Error('El nombre de usuario ya existe');
    }
    if (cambios.rol !== 'Encargado') {
        cambios.sucursal = null;
    }
    if (datos.password !== undefined && datos.password !== '') {
        if (typeof datos.password !== 'string' ||
            datos.password.length < 8 ||
            Buffer.byteLength(datos.password, 'utf8') > 72) {
            throw new Error('Contraseña no valida');
        }
        cambios.password = await bcrypt.hash(
            datos.password,
            10
        );
    }
    return await usuarioRepository.actualizar(id, cambios);
}
async function eliminar(id, usuario) {
    validarAdministrador(usuario);
    const eliminado = await usuarioRepository.eliminar(id);
    if (!eliminado) {
        throw new Error('El usuario no existe');
    }
    return { mensaje: 'Usuario eliminado correctamente' };
}
async function iniciarSesion(nombreUsuario, password) {
    if (typeof nombreUsuario !== 'string' ||
        typeof password !== 'string') {
        throw new Error('Credenciales incorrectas');
    }
    const cuenta = await usuarioRepository.obtenerPorUsuario(
        nombreUsuario.trim()
    );
    if (!cuenta) {
        throw new Error('Credenciales incorrectas');
    }
    const passwordCorrecta = await bcrypt.compare(
        password,
        cuenta.password
    );
    if (!passwordCorrecta) {
        throw new Error('Credenciales incorrectas');
    }
    const token = jwt.sign(
        {
            sub: String(cuenta._id)
        },
        process.env.JWT_SECRET,
        { expiresIn: '8h' }
    );
    return {
        token: token,
        usuario: {
            _id: cuenta._id,
            nombre: cuenta.nombre,
            usuario: cuenta.usuario,
            rol: cuenta.rol,
            sucursal: cuenta.sucursal
        }
    };
}
module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar,
    iniciarSesion
};