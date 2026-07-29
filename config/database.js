const { Sequelize } = require('sequelize');
require('dotenv').config();

/**
Creamos una instancia de sequelize conectada
a MySQL. utilizamos las siguientes variables:

@param String DB_NAME se utiliza para tomar la base de datos del programa
@param String DB_USER se utiliza para el usuario. puede ser root
@param String DB_PASSWORD se utiliza para la contraseña
@returns vacio, solo conecta a la instancia de la base de datos
**/


const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
    timezone: '-06:00',
    define: {
      freezeTableName: true,
      timestamps: true
    }
  }
);

module.exports = sequelize;
