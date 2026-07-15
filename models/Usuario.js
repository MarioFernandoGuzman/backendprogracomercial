const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  id_usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuario: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  nombre_usuario: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  correo_usuario: {
    type: DataTypes.STRING(100)
  },
  estado_usuario: {
    type: DataTypes.TINYINT,
    defaultValue: 1
  },
  dpi_usuario: {
    type: DataTypes.STRING(20)
  },
  id_rol: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'usuarios',
  timestamps: true
});

module.exports = Usuario;
