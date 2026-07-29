const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Permiso = sequelize.define('Permiso', {
  id_permiso: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre_permiso: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  descripcion_permiso: {
    type: DataTypes.STRING(255)
  },
  estado_permiso: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  }
}, {
  tableName: 'permisos',
  timestamps: true
});

module.exports = Permiso;
