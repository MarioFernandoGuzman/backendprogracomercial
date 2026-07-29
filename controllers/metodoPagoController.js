const { MetodoPago } = require('../models');
const factoryController = require('../utils/factoryController');

/**
 * Controlador para Método de Pago generado a partir de la fábrica genérica
 */
module.exports = factoryController(
  MetodoPago, 
  'id_metodo_pago', 
  'Método de pago', 
  ['nombre_metodo_pago', 'cuenta_metodo_pago'], 
  [], 
  'estado_metodo_pago'
);
