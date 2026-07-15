const { DetalleMetodoPago, MetodoPago, Venta } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await DetalleMetodoPago.findAll({
      where: { estado_detalle_metodos_pago: 1 },
      include: [
        { model: MetodoPago, as: 'metodoPago' },
        { model: Venta, as: 'venta' }
      ]
    });
    res.status(200).json({ message: 'Detalles de métodos de pago obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener detalles de métodos de pago', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await DetalleMetodoPago.findByPk(req.params.id, {
      include: [
        { model: MetodoPago, as: 'metodoPago' },
        { model: Venta, as: 'venta' }
      ]
    });
    if (!data) return res.status(404).json({ message: 'Detalle de método de pago no encontrado' });
    res.status(200).json({ message: 'Detalle de método de pago obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener detalle de método de pago', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await DetalleMetodoPago.create(req.body);
    res.status(201).json({ message: 'Detalle de método de pago creado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear detalle de método de pago', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await DetalleMetodoPago.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Detalle de método de pago no encontrado' });
    await data.update(req.body);
    res.status(200).json({ message: 'Detalle de método de pago actualizado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar detalle de método de pago', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await DetalleMetodoPago.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Detalle de método de pago no encontrado' });
    await data.update({ estado_detalle_metodos_pago: 0 });
    res.status(200).json({ message: 'Detalle de método de pago eliminado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar detalle de método de pago', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
