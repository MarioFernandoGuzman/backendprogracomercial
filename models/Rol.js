const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Rol = sequelize.define('Rol', {
  id_rol: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre_rol: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  estado_rol: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'roles',
  timestamps: true
});

module.exports = Rol;
