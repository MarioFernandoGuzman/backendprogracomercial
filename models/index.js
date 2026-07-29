const sequelize = require('../config/database');

// Import models
const Presentacion = require('./Presentacion');
const CasaMedica = require('./CasaMedica');
const Rol = require('./Rol');
const Cliente = require('./Cliente');
const MetodoPago = require('./MetodoPago');
const Proveedor = require('./Proveedor');
const Medicamento = require('./Medicamento');
const Lote = require('./Lote');
const Usuario = require('./Usuario');
const Compra = require('./Compra');
const DetalleCompra = require('./DetalleCompra');
const Venta = require('./Venta');
const DetalleVenta = require('./DetalleVenta');
const DetalleMetodoPago = require('./DetalleMetodoPago');
const Permiso = require('./Permiso');
const RolPermiso = require('./RolPermiso');

// =====================================================
// Associations
// =====================================================

// CasaMedica -> Proveedor
CasaMedica.hasMany(Proveedor, { foreignKey: 'id_casa_medica', as: 'proveedores' });
Proveedor.belongsTo(CasaMedica, { foreignKey: 'id_casa_medica', as: 'casaMedica' });

// Presentacion -> Medicamento
Presentacion.hasMany(Medicamento, { foreignKey: 'id_presentacion', as: 'medicamentos' });
Medicamento.belongsTo(Presentacion, { foreignKey: 'id_presentacion', as: 'presentacion' });

// Medicamento -> Lote
Medicamento.hasMany(Lote, { foreignKey: 'id_medicamento', as: 'lotes' });
Lote.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Rol -> Usuario
Rol.hasMany(Usuario, { foreignKey: 'id_rol', as: 'usuarios' });
Usuario.belongsTo(Rol, { foreignKey: 'id_rol', as: 'rol' });

// Proveedor -> Compra
Proveedor.hasMany(Compra, { foreignKey: 'id_proveedor', as: 'compras' });
Compra.belongsTo(Proveedor, { foreignKey: 'id_proveedor', as: 'proveedor' });

// Compra -> DetalleCompra
Compra.hasMany(DetalleCompra, { foreignKey: 'id_compra', as: 'detalles' });
DetalleCompra.belongsTo(Compra, { foreignKey: 'id_compra', as: 'compra' });

// Medicamento -> DetalleCompra
Medicamento.hasMany(DetalleCompra, { foreignKey: 'id_medicamento', as: 'detallesCompra' });
DetalleCompra.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Usuario -> Venta
Usuario.hasMany(Venta, { foreignKey: 'id_usuario', as: 'ventas' });
Venta.belongsTo(Usuario, { foreignKey: 'id_usuario', as: 'usuario' });

// Cliente -> Venta
Cliente.hasMany(Venta, { foreignKey: 'id_cliente', as: 'ventas' });
Venta.belongsTo(Cliente, { foreignKey: 'id_cliente', as: 'cliente' });

// Venta -> DetalleVenta
Venta.hasMany(DetalleVenta, { foreignKey: 'id_venta', as: 'detalles' });
DetalleVenta.belongsTo(Venta, { foreignKey: 'id_venta', as: 'venta' });

// Medicamento -> DetalleVenta
Medicamento.hasMany(DetalleVenta, { foreignKey: 'id_medicamento', as: 'detallesVenta' });
DetalleVenta.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Lote -> DetalleVenta
Lote.hasMany(DetalleVenta, { foreignKey: 'id_lote', as: 'detallesVenta' });
DetalleVenta.belongsTo(Lote, { foreignKey: 'id_lote', as: 'lote' });

// Venta -> DetalleMetodoPago
Venta.hasMany(DetalleMetodoPago, { foreignKey: 'id_venta', as: 'metodosPago' });
DetalleMetodoPago.belongsTo(Venta, { foreignKey: 'id_venta', as: 'venta' });

// MetodoPago -> DetalleMetodoPago
MetodoPago.hasMany(DetalleMetodoPago, { foreignKey: 'id_metodo_pago', as: 'detalles' });
DetalleMetodoPago.belongsTo(MetodoPago, { foreignKey: 'id_metodo_pago', as: 'metodoPago' });

// =====================================================
// Permisos Associations
// =====================================================

// Rol -> RolPermiso
Rol.hasMany(RolPermiso, { foreignKey: 'id_rol', as: 'rolPermisos' });
RolPermiso.belongsTo(Rol, { foreignKey: 'id_rol', as: 'rol' });

// Permiso -> RolPermiso
Permiso.hasMany(RolPermiso, { foreignKey: 'id_permiso', as: 'rolPermisos' });
RolPermiso.belongsTo(Permiso, { foreignKey: 'id_permiso', as: 'permiso' });

module.exports = {
  sequelize,
  Presentacion,
  CasaMedica,
  Rol,
  Cliente,
  MetodoPago,
  Proveedor,
  Medicamento,
  Lote,
  Usuario,
  Compra,
  DetalleCompra,
  Venta,
  DetalleVenta,
  DetalleMetodoPago,
  Permiso,
  RolPermiso
};
