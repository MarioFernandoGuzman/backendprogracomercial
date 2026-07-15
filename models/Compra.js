const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Compra = sequelize.define('Compra', {
  id_compra: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha_compra: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  total_compra: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  estado_compra: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  id_proveedor: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'compras',
  timestamps: true
});

module.exports = Compra;
