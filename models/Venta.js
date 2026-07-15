const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Venta = sequelize.define('Venta', {
  id_venta: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha_venta: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  estado_venta: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  total_venta: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  id_usuario: {
    type: DataTypes.INTEGER
  },
  id_cliente: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'venta',
  timestamps: true
});

module.exports = Venta;
