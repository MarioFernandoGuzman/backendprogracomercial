const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lote = sequelize.define('Lote', {
  id_lote: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha_vencimiento: {
    type: DataTypes.DATEONLY
  },
  fecha_produccion: {
    type: DataTypes.DATEONLY
  },
  precio_lote: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  estado_lote: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  existencia_lote: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  id_medicamento: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'lote',
  timestamps: true
});

module.exports = Lote;
