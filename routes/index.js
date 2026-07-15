const router = require('express').Router();

router.use('/presentaciones', require('./presentacionRoutes'));
router.use('/casas-medicas', require('./casaMedicaRoutes'));
router.use('/roles', require('./rolRoutes'));
router.use('/clientes', require('./clienteRoutes'));
router.use('/metodos-pago', require('./metodoPagoRoutes'));
router.use('/proveedores', require('./proveedorRoutes'));
router.use('/medicamentos', require('./medicamentoRoutes'));
router.use('/lotes', require('./loteRoutes'));
router.use('/usuarios', require('./usuarioRoutes'));
router.use('/compras', require('./compraRoutes'));
router.use('/ventas', require('./ventaRoutes'));
router.use('/detalle-metodos-pago', require('./detalleMetodoPagoRoutes'));

module.exports = router;
