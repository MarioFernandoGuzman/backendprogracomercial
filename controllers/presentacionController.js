const { Presentacion } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await Presentacion.findAll({ where: { estado_presentacion: 1 } });
    res.status(200).json({ message: 'Presentaciones obtenidas correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener presentaciones', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await Presentacion.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Presentación no encontrada' });
    res.status(200).json({ message: 'Presentación obtenida correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener presentación', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await Presentacion.create(req.body);
    res.status(201).json({ message: 'Presentación creada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear presentación', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await Presentacion.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Presentación no encontrada' });
    await data.update(req.body);
    res.status(200).json({ message: 'Presentación actualizada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar presentación', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await Presentacion.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Presentación no encontrada' });
    await data.update({ estado_presentacion: 0 });
    res.status(200).json({ message: 'Presentación eliminada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar presentación', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
