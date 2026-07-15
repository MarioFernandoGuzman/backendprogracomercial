const { CasaMedica } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await CasaMedica.findAll({ where: { estado_casa_medica: 1 } });
    res.status(200).json({ message: 'Casas médicas obtenidas correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener casas médicas', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await CasaMedica.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Casa médica no encontrada' });
    res.status(200).json({ message: 'Casa médica obtenida correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener casa médica', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await CasaMedica.create(req.body);
    res.status(201).json({ message: 'Casa médica creada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear casa médica', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await CasaMedica.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Casa médica no encontrada' });
    await data.update(req.body);
    res.status(200).json({ message: 'Casa médica actualizada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar casa médica', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await CasaMedica.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Casa médica no encontrada' });
    await data.update({ estado_casa_medica: 0 });
    res.status(200).json({ message: 'Casa médica eliminada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar casa médica', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
