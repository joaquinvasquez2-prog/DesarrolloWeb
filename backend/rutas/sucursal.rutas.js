const express = require('express');
const router = express.Router();
const sucursalController = require('../controladores/sucursal.controller');
const autenticar = require('../middlewares/auth.middleware');
router.get('/', autenticar, sucursalController.obtenerTodas);
router.get('/asignacion', autenticar, sucursalController.listarParaAsignacion);
router.get('/:id', autenticar, sucursalController.obtenerPorId);
module.exports = router;