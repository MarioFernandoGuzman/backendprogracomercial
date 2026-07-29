const { Proveedor, CasaMedica } = require('../models');
const factoryController = require('../utils/factoryController');

/**
 * Controlador para Proveedor generado a partir de la fábrica genérica
 */
module.exports = factoryController(
  Proveedor, 
  'id_proveedor', 
  'Proveedor', 
  ['nombre_proveedor', 'telefono_proveedor', 'correo_proveedor'], 
  [{ model: CasaMedica, as: 'casaMedica' }], 
  'estado_proveedor'
);
