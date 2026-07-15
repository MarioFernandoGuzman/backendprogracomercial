const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleMetodoPago = sequelize.define('DetalleMetodoPago', {
  id_detalle_metodos_pago: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cantidad_detalle_metodos_pago: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  estado_detalle_metodos_pago: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  id_venta: {
    type: DataTypes.INTEGER
  },
  id_metodo_pago: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'detalle_metodos_pago',
  timestamps: true
});

module.exports = DetalleMetodoPago;
