const { Medicamento, Presentacion, Lote } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await Medicamento.findAll({
      where: { estado_medicamento: 1 },
      include: [{ model: Presentacion, as: 'presentacion' }]
    });
    res.status(200).json({ message: 'Medicamentos obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener medicamentos', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await Medicamento.findByPk(req.params.id, {
      include: [
        { model: Presentacion, as: 'presentacion' },
        { model: Lote, as: 'lotes' }
      ]
    });
    if (!data) return res.status(404).json({ message: 'Medicamento no encontrado' });
    res.status(200).json({ message: 'Medicamento obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener medicamento', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await Medicamento.create(req.body);
    res.status(201).json({ message: 'Medicamento creado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear medicamento', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await Medicamento.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Medicamento no encontrado' });
    await data.update(req.body);
    res.status(200).json({ message: 'Medicamento actualizado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar medicamento', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await Medicamento.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Medicamento no encontrado' });
    await data.update({ estado_medicamento: 0 });
    res.status(200).json({ message: 'Medicamento eliminado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar medicamento', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
