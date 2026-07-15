const { Venta, DetalleVenta, DetalleMetodoPago, Usuario, Cliente, Medicamento, MetodoPago, sequelize } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await Venta.findAll({
      where: { estado_venta: 1 },
      include: [
        { model: Usuario, as: 'usuario' },
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] },
        { model: DetalleMetodoPago, as: 'metodosPago', include: [{ model: MetodoPago, as: 'metodoPago' }] }
      ]
    });
    res.status(200).json({ message: 'Ventas obtenidas correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener ventas', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await Venta.findByPk(req.params.id, {
      include: [
        { model: Usuario, as: 'usuario' },
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] },
        { model: DetalleMetodoPago, as: 'metodosPago', include: [{ model: MetodoPago, as: 'metodoPago' }] }
      ]
    });
    if (!data) return res.status(404).json({ message: 'Venta no encontrada' });
    res.status(200).json({ message: 'Venta obtenida correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener venta', error: error.message });
  }
};

const create = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { id_usuario, id_cliente, detalles, metodosPago } = req.body;
    const total_venta = detalles.reduce((sum, d) => sum + d.subtotal_detalle_venta, 0);
    const venta = await Venta.create({ id_usuario, id_cliente, total_venta }, { transaction: t });
    const detallesData = detalles.map(d => ({
      id_venta: venta.id_venta,
      id_medicamento: d.id_medicamento,
      cantidad_detalle_venta: d.cantidad_detalle_venta,
      subtotal_detalle_venta: d.subtotal_detalle_venta
    }));
    await DetalleVenta.bulkCreate(detallesData, { transaction: t });
    const metodosData = metodosPago.map(m => ({
      id_venta: venta.id_venta,
      id_metodo_pago: m.id_metodo_pago,
      cantidad_detalle_metodos_pago: m.cantidad_detalle_metodos_pago
    }));
    await DetalleMetodoPago.bulkCreate(metodosData, { transaction: t });
    await t.commit();
    const data = await Venta.findByPk(venta.id_venta, {
      include: [
        { model: Usuario, as: 'usuario' },
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] },
        { model: DetalleMetodoPago, as: 'metodosPago', include: [{ model: MetodoPago, as: 'metodoPago' }] }
      ]
    });
    res.status(201).json({ message: 'Venta creada correctamente', data });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: 'Error al crear venta', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await Venta.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Venta no encontrada' });
    await data.update(req.body);
    res.status(200).json({ message: 'Venta actualizada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar venta', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await Venta.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Venta no encontrada' });
    await data.update({ estado_venta: 0 });
    res.status(200).json({ message: 'Venta eliminada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar venta', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
