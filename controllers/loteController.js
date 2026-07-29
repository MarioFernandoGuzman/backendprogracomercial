const { Lote, Medicamento, sequelize } = require('../models');

/**
 * Obtiene todos los lotes activos incluyendo detalles de su medicamento.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con lista de lotes
 */
const getAll = async (req, res) => {
  try {
    const data = await Lote.findAll({
      where: { estado_lote: 1 },
      include: [{ model: Medicamento, as: 'medicamento' }]
    });
    res.status(200).json({ message: 'Lotes obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener lotes', error: error.message });
  }
};

/**
 * Obtiene un lote específico por ID.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el lote
 */
const getById = async (req, res) => {
  try {
    const data = await Lote.findByPk(req.params.id, {
      include: [{ model: Medicamento, as: 'medicamento' }]
    });
    if (!data) return res.status(404).json({ message: 'Lote no encontrado' });
    res.status(200).json({ message: 'Lote obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener lote', error: error.message });
  }
};

/**
 * Crea un nuevo lote (generalmente invocado automáticamente al comprar).
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el lote creado
 */
const create = async (req, res) => {
  try {
    const data = await Lote.create(req.body);
    res.status(201).json({ message: 'Lote creado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear lote', error: error.message });
  }
};

/**
 * Actualiza los datos de un lote.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el lote actualizado
 */
const update = async (req, res) => {
  try {
    const data = await Lote.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Lote no encontrado' });
    await data.update(req.body);
    res.status(200).json({ message: 'Lote actualizado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar lote', error: error.message });
  }
};

/**
 * Da de baja un lote (Ej. por expiración o desecho).
 * Sólo el Administrador puede realizar esta acción.
 * Resta las existencias del lote del total del medicamento.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con confirmación
 */
const remove = async (req, res) => {
  if (req.user?.rol?.nombre_rol !== 'Administrador') {
    return res.status(403).json({ message: 'Solo los administradores pueden dar de baja lotes' });
  }

  const t = await sequelize.transaction();
  try {
    const data = await Lote.findByPk(req.params.id, { transaction: t });
    if (!data) throw new Error('Lote no encontrado');
    if (data.estado_lote === 0) throw new Error('El lote ya está dado de baja');

    // Descontar existencia del lote
    const cantidadAnular = data.existencia_lote;
    await data.update({ estado_lote: 0, existencia_lote: 0 }, { transaction: t });

    // Descontar del total del medicamento
    const med = await Medicamento.findByPk(data.id_medicamento, { transaction: t });
    if (med && cantidadAnular > 0) {
      await med.decrement('existencia_total_medicamento', { by: cantidadAnular, transaction: t });
    }

    await t.commit();
    res.status(200).json({ message: 'Lote dado de baja y existencias ajustadas correctamente', data });
  } catch (error) {
    await t.rollback();
    res.status(400).json({ message: error.message || 'Error al dar de baja el lote' });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
