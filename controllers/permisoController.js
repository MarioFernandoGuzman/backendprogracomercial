const { Permiso } = require('../models');
const factoryController = require('../utils/factoryController');

/**
 * Controlador para Permiso generado a partir de la fábrica genérica
 */
module.exports = factoryController(
  Permiso, 
  'id_permiso', 
  'Permiso', 
  ['modulo'], 
  [], 
  'estado_permiso'
);
