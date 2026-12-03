const express = require('express');
const router = express.Router();
const equipoController = require('../controladores/equipo.controller');
const autenticar = require('../middlewares/auth.middleware');
router.get('/', autenticar, equipoController.obtenerTodos);
router.get('/sucursal/:idSucursal', autenticar, equipoController.obtenerPorSucursal);
router.get('/:id', autenticar, equipoController.obtenerPorId);
router.patch('/:id/estado', autenticar, equipoController.actualizarEstado);
module.exports = router;