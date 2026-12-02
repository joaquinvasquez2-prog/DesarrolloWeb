const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({
    path: path.join(__dirname, '.env')
});
const conectarDB = require('./config/basededatos');
const Sucursal = require('./modelos/sucursal.model');
const Usuario = require('./modelos/usuario.model');
const Equipo = require('./modelos/equipo.model');
const Incidencia = require('./modelos/incidencia.model');
async function buscarOCrear(modelo, filtro, datos) {
    const existente = await modelo.findOne(filtro);
    if (existente) {
        return existente;
    }
    return await modelo.create(datos);
}
async function seed() {
    try {
        await conectarDB();
        if (!process.env.SEED_PASSWORD) {
            throw new Error('SEED_PASSWORD no configurada');
        }
        const puenteAlto = await buscarOCrear(
            Sucursal,
            { nombre: 'Puente Alto' },
            { nombre: 'Puente Alto' }
        );
        const laFlorida = await buscarOCrear(
            Sucursal,
            { nombre: 'La Florida' },
            { nombre: 'La Florida' }
        );
        const providencia = await buscarOCrear(
            Sucursal,
            { nombre: 'Providencia' },
            { nombre: 'Providencia' }
        );
        console.log('Sucursales cargadas');
        const password = await bcrypt.hash(
            process.env.SEED_PASSWORD, 10
        );
        const usuarios = [
            {
                nombre: 'Administrador General',
                usuario: 'admin',
                password: password,
                rol: 'Administrador',
                sucursal: null
            },
            {
                nombre: 'Roberto Perez',
                usuario: 'tecnico',
                password: password,
                rol: 'Tecnico',
                sucursal: null
            },
            {
                nombre: 'Juan Gonzalez',
                usuario: 'encargado1',
                password: password,
                rol: 'Encargado',
                sucursal: puenteAlto._id
            },
            {
                nombre: 'Diego Soto',
                usuario: 'encargado2',
                password: password,
                rol: 'Encargado',
                sucursal: laFlorida._id
            },
            {
                nombre: 'Benjamin Silva',
                usuario: 'encargado3',
                password: password,
                rol: 'Encargado',
                sucursal: providencia._id
            }
        ];
        for (const usuario of usuarios) {
            await buscarOCrear(
                Usuario,
                { usuario: usuario.usuario },
                usuario
            );
        }
        console.log('Usuarios cargados');
        const equipos = [
            {
                nombre: 'Caja 01',
                tipo: 'Caja',
                estado: 'Con falla',
                sucursal: puenteAlto._id
            },
            {
                nombre: 'Balanza 01',
                tipo: 'Balanza',
                estado: 'Funcionando',
                sucursal: puenteAlto._id
            },
            {
                nombre: 'Impresora 01',
                tipo: 'Impresora',
                estado: 'Fuera de servicio',
                sucursal: puenteAlto._id
            },
            {
                nombre: 'Caja 01',
                tipo: 'Caja',
                estado: 'Funcionando',
                sucursal: laFlorida._id
            },
            {
                nombre: 'Balanza 01',
                tipo: 'Balanza',
                estado: 'Con falla',
                sucursal: laFlorida._id
            },
            {
                nombre: 'Impresora 01',
                tipo: 'Impresora',
                estado: 'Funcionando',
                sucursal: laFlorida._id
            },
            {
                nombre: 'Caja 01',
                tipo: 'Caja',
                estado: 'Funcionando',
                sucursal: providencia._id
            },
            {
                nombre: 'Balanza 01',
                tipo: 'Balanza',
                estado: 'Funcionando',
                sucursal: providencia._id
            },
            {
                nombre: 'Impresora 01',
                tipo: 'Impresora',
                estado: 'Funcionando',
                sucursal: providencia._id
            }
        ];
        const equiposCreados = [];
        for (const equipo of equipos) {
            const resultado = await buscarOCrear(
                Equipo,
                {
                    nombre: equipo.nombre,
                    sucursal: equipo.sucursal
                },
                equipo
            );
            equiposCreados.push(resultado);
        }
        console.log('Equipos cargados');
        const incidencias = [
            {
                equipo: equiposCreados[0]._id,
                descripcion: 'La caja no procesa pagos',
                fechareporte: new Date('2026-11-25'),
                fecharesolucion: null
            },
            {
                equipo: equiposCreados[1]._id,
                descripcion: 'Error en la calibracion',
                fechareporte: new Date('2026-11-20'),
                fecharesolucion: new Date('2026-11-21')
            },
            {
                equipo: equiposCreados[2]._id,
                descripcion: 'La impresora no enciende',
                fechareporte: new Date('2026-11-26'),
                fecharesolucion: null
            },
            {
                equipo: equiposCreados[4]._id,
                descripcion: 'La balanza muestra un peso incorrecto',
                fechareporte: new Date('2026-11-27'),
                fecharesolucion: null
            },
            {
                equipo: equiposCreados[5]._id,
                descripcion: 'Atasco de papel',
                fechareporte: new Date('2026-11-22'),
                fecharesolucion: new Date('2026-11-23')
            },
            {
                equipo: equiposCreados[6]._id,
                descripcion: 'Problema con lector de tarjetas',
                fechareporte: new Date('2026-11-18'),
                fecharesolucion: new Date('2026-11-19')
            }
        ];
        for (const incidencia of incidencias) {
            await buscarOCrear(
                Incidencia,
                {
                    equipo: incidencia.equipo,
                    descripcion: incidencia.descripcion,
                    fechareporte: incidencia.fechareporte
                },
                incidencia
            );
        }
        console.log('Incidencias cargadas');
        console.log('Seed completado correctamente');
    } catch (error) {
        console.error('Error en el seed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}
seed();