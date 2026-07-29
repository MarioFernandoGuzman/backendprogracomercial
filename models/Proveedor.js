const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Proveedor = sequelize.define('Proveedor', {
  id_proveedor: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre_proveedor: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  estado_proveedor: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  telefono_proveedor: {
    type: DataTypes.STRING(20)
  },
  direccion_proveedor: {
    type: DataTypes.STRING(255)
  },
  correo_proveedor: {
    type: DataTypes.STRING(100)
  },
  id_casa_medica: {
    type: DataTypes.INTEGER
  },
  total_adquirido_proveedor: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0.00
  }
}, {
  tableName: 'proveedor',
  timestamps: true
});

module.exports = Proveedor;
