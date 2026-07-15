const { Lote, Medicamento } = require('../models');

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

const create = async (req, res) => {
  try {
    const data = await Lote.create(req.body);
    res.status(201).json({ message: 'Lote creado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear lote', error: error.message });
  }
};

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

const remove = async (req, res) => {
  try {
    const data = await Lote.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Lote no encontrado' });
    await data.update({ estado_lote: 0 });
    res.status(200).json({ message: 'Lote eliminado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar lote', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
