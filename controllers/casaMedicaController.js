const { CasaMedica } = require('../models');
const factoryController = require('../utils/factoryController');

/**
 * Controlador para Casa Médica generado a partir de la fábrica genérica
 */
module.exports = factoryController(
  CasaMedica, 
  'id_casa_medica', 
  'Casa médica', 
  ['nombre_casa_medica'], 
  [], 
  'estado_casa_medica'
);
