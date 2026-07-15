const { Compra, DetalleCompra, Proveedor, Medicamento, sequelize } = require('../models');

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

const create = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { id_proveedor, detalles } = req.body;
    const total_compra = detalles.reduce((sum, d) => sum + d.subtotal_compra, 0);
    const compra = await Compra.create({ id_proveedor, total_compra }, { transaction: t });
    const detallesData = detalles.map(d => ({
      id_compra: compra.id_compra,
      id_medicamento: d.id_medicamento,
      cantidad_compra: d.cantidad_compra,
      subtotal_compra: d.subtotal_compra
    }));
    await DetalleCompra.bulkCreate(detallesData, { transaction: t });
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
