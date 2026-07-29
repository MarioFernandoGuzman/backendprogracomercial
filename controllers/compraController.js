const { Compra, DetalleCompra, Proveedor, Medicamento, Lote, sequelize } = require('../models');

/**
 * Obtiene todas las compras activas incluyendo el proveedor y los detalles de los medicamentos.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con lista de compras
 */
const getAll = async (req, res) => {
  try {
    const data = await Compra.findAll({
      where: { estado_compra: 1 },
      include: [
        { model: Proveedor, as: 'proveedor' },
        { model: DetalleCompra, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] }
      ]
    });
    res.status(200).json({ message: 'Compras obtenidas correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener compras', error: error.message });
  }
};

/**
 * Obtiene una compra específica por ID, con sus detalles.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con la compra
 */
const getById = async (req, res) => {
  try {
    const data = await Compra.findByPk(req.params.id, {
      include: [
        { model: Proveedor, as: 'proveedor' },
        { model: DetalleCompra, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] }
      ]
    });
    if (!data) return res.status(404).json({ message: 'Compra no encontrada' });
    res.status(200).json({ message: 'Compra obtenida correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener compra', error: error.message });
  }
};

/**
 * Crea una compra nueva (Transacción).
 * - Calcula el total de la compra.
 * - Registra los detalles (medicamentos adquiridos).
 * - Genera un nuevo Lote por cada medicamento.
 * - Suma las existencias compradas al total general del Medicamento.
 * - Suma el total monetario al histórico del Proveedor.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con la compra creada
 */
const create = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { id_proveedor, detalles } = req.body;
    
    // 1. Calculate total
    const total_compra = detalles.reduce((sum, d) => sum + d.subtotal_compra, 0);
    
    // 2. Create Compra
    const compra = await Compra.create({ id_proveedor, total_compra }, { transaction: t });
    
    for (const d of detalles) {
      // 3. Create DetalleCompra
      await DetalleCompra.create({
        id_compra: compra.id_compra,
        id_medicamento: d.id_medicamento,
        cantidad_compra: d.cantidad_compra,
        subtotal_compra: d.subtotal_compra
      }, { transaction: t });
      
      // 4. Create Lote
      // Calculate unit price for lote
      const unitPrice = d.cantidad_compra > 0 ? d.subtotal_compra / d.cantidad_compra : 0;
      await Lote.create({
        id_medicamento: d.id_medicamento,
        fecha_produccion: d.fecha_produccion,
        fecha_vencimiento: d.fecha_vencimiento,
        precio_lote: unitPrice,
        existencia_lote: d.cantidad_compra
      }, { transaction: t });
      
      // 5. Update Medicamento stock
      const medicamento = await Medicamento.findByPk(d.id_medicamento, { transaction: t });
      if (medicamento) {
        await medicamento.increment('existencia_total_medicamento', { by: d.cantidad_compra, transaction: t });
      }
    }
    
    // 6. Update Proveedor total
    const proveedor = await Proveedor.findByPk(id_proveedor, { transaction: t });
    if (proveedor) {
      const newTotal = parseFloat(proveedor.total_adquirido_proveedor) + parseFloat(total_compra);
      await proveedor.update({ total_adquirido_proveedor: newTotal }, { transaction: t });
    }
    
    await t.commit();
    
    const data = await Compra.findByPk(compra.id_compra, {
      include: [
        { model: Proveedor, as: 'proveedor' },
        { model: DetalleCompra, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] }
      ]
    });
    res.status(201).json({ message: 'Compra creada correctamente', data });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: 'Error al crear compra', error: error.message });
  }
};

/**
 * Actualiza datos básicos de la compra.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con la compra actualizada
 */
const update = async (req, res) => {
  try {
    const data = await Compra.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Compra no encontrada' });
    await data.update(req.body);
    res.status(200).json({ message: 'Compra actualizada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar compra', error: error.message });
  }
};

/**
 * Elimina (soft delete) una compra.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con mensaje de éxito
 */
const remove = async (req, res) => {
  try {
    const data = await Compra.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Compra no encontrada' });
    await data.update({ estado_compra: 0 });
    res.status(200).json({ message: 'Compra eliminada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar compra', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
