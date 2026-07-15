const { MetodoPago } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await MetodoPago.findAll({ where: { estado_metodo_pago: 1 } });
    res.status(200).json({ message: 'Métodos de pago obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener métodos de pago', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await MetodoPago.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Método de pago no encontrado' });
    res.status(200).json({ message: 'Método de pago obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener método de pago', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await MetodoPago.create(req.body);
    res.status(201).json({ message: 'Método de pago creado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear método de pago', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await MetodoPago.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Método de pago no encontrado' });
    await data.update(req.body);
    res.status(200).json({ message: 'Método de pago actualizado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar método de pago', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await MetodoPago.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Método de pago no encontrado' });
    await data.update({ estado_metodo_pago: 0 });
    res.status(200).json({ message: 'Método de pago eliminado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar método de pago', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
