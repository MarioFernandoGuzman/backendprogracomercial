const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MetodoPago = sequelize.define('MetodoPago', {
  id_metodo_pago: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre_metodo_pago: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  cuenta_metodo_pago: {
    type: DataTypes.STRING(100)
  },
  estado_metodo_pago: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'metodos_pago',
  timestamps: true
});

module.exports = MetodoPago;
