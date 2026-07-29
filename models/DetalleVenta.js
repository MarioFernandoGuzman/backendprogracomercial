const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleVenta = sequelize.define('DetalleVenta', {
  id_detalle_venta: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  cantidad_detalle_venta: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  subtotal_detalle_venta: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  estado_detalle_venta: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  id_medicamento: {
    type: DataTypes.INTEGER
  },
  id_venta: {
    type: DataTypes.INTEGER
  },
  id_lote: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'detalle_venta',
  timestamps: true
});

module.exports = DetalleVenta;
