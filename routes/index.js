const router = require('express').Router();
const { auth, checkPermiso } = require('../middlewares/auth');

// Ruta pública: Login
router.use('/usuarios', require('./usuarioRoutes'));

// Middleware de autenticación para todas las rutas siguientes
router.use(auth);

// Rutas protegidas con permisos
router.use('/presentaciones', checkPermiso('presentaciones'), require('./presentacionRoutes'));
router.use('/casas-medicas', checkPermiso('casas_medicas'), require('./casaMedicaRoutes'));
router.use('/roles', checkPermiso('roles'), require('./rolRoutes'));
router.use('/clientes', checkPermiso('clientes'), require('./clienteRoutes'));
router.use('/metodos-pago', checkPermiso('metodos_pago'), require('./metodoPagoRoutes'));
router.use('/proveedores', checkPermiso('proveedores'), require('./proveedorRoutes'));
router.use('/medicamentos', checkPermiso('medicamentos'), require('./medicamentoRoutes'));
router.use('/lotes', checkPermiso('lotes'), require('./loteRoutes'));
router.use('/compras', checkPermiso('compras'), require('./compraRoutes'));
router.use('/ventas', checkPermiso('ventas'), require('./ventaRoutes'));
router.use('/detalle-metodos-pago', checkPermiso('ventas'), require('./detalleMetodoPagoRoutes'));
router.use('/permisos', checkPermiso('roles'), require('./permisoRoutes'));

module.exports = router;
