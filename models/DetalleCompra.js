const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleCompra = sequelize.define('DetalleCompra', {
  id_detalle_compra: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_compra: {
    type: DataTypes.INTEGER
  },
  id_medicamento: {
    type: DataTypes.INTEGER
  },
  cantidad_compra: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  subtotal_compra: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  estado_compra: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'detalle_compra',
  timestamps: true
});

module.exports = DetalleCompra;
