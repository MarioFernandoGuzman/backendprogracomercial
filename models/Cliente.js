const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('Cliente', {
  id_cliente: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre_cliente: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  ni_cliente: {
    type: DataTypes.STRING(50)
  },
  estado_cliente: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'cliente',
  timestamps: true
});

module.exports = Cliente;
