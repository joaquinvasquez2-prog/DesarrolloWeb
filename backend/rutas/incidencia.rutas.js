const express = require('express');
const router = express.Router();
const incidenciaController = require('../controladores/incidencia.controller');
const autenticar = require('../middlewares/auth.middleware');
router.get('/', autenticar, incidenciaController.obtenerTodas);
router.get('/sucursal/:idSucursal', autenticar, incidenciaController.obtenerPorSucursal);
router.post('/', autenticar, incidenciaController.crear);
router.patch('/:id/resolver', autenticar, incidenciaController.resolver);
module.exports = router;