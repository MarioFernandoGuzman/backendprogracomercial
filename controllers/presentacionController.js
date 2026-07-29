const { Presentacion } = require('../models');
const factoryController = require('../utils/factoryController');

/**
 * Controlador para Presentación generado a partir de la fábrica genérica
 */
module.exports = factoryController(
  Presentacion, 
  'id_presentacion', 
  'Presentación', 
  ['nombre_presentacion'], 
  [], 
  'estado_presentacion'
);
