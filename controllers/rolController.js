const { Rol } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await Rol.findAll({ where: { estado_rol: 1 } });
    res.status(200).json({ message: 'Roles obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener roles', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await Rol.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Rol no encontrado' });
    res.status(200).json({ message: 'Rol obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener rol', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await Rol.create(req.body);
    res.status(201).json({ message: 'Rol creado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear rol', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await Rol.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Rol no encontrado' });
    await data.update(req.body);
    res.status(200).json({ message: 'Rol actualizado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar rol', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await Rol.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Rol no encontrado' });
    await data.update({ estado_rol: 0 });
    res.status(200).json({ message: 'Rol eliminado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar rol', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
