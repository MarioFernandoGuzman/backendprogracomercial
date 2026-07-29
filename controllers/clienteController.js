const { Cliente } = require('../models');
const factoryController = require('../utils/factoryController');

/**
 * Controlador para Cliente generado a partir de la fábrica genérica
 */
module.exports = factoryController(
  Cliente, 
  'id_cliente', 
  'Cliente', 
  ['nombre_cliente', 'ni_cliente'], 
  [], 
  'estado_cliente'
);
