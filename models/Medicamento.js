const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Medicamento = sequelize.define('Medicamento', {
  id_medicamento: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  codigo_barras_medicamento: {
    type: DataTypes.STRING(100)
  },
  nombre_medicamento: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  cantidad_por_paquete: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  precio_mayorista: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  precio_minimo: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  precio_venta: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  },
  componente_activo: {
    type: DataTypes.STRING(200)
  },
  estado_medicamento: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  venta_libre: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  existencia_total_medicamento: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  id_presentacion: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'medicamento',
  timestamps: true
});

module.exports = Medicamento;
