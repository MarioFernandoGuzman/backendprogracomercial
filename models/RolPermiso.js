const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const RolPermiso = sequelize.define('RolPermiso', {
  id_rol_permiso: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_rol: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_permiso: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  estado_rol_permiso: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'rol_permiso',
  timestamps: true
});

module.exports = RolPermiso;
