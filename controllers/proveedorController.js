const { Proveedor, CasaMedica } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await Proveedor.findAll({
      where: { estado_proveedor: 1 },
      include: [{ model: CasaMedica, as: 'casaMedica' }]
    });
    res.status(200).json({ message: 'Proveedores obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener proveedores', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await Proveedor.findByPk(req.params.id, {
      include: [{ model: CasaMedica, as: 'casaMedica' }]
    });
    if (!data) return res.status(404).json({ message: 'Proveedor no encontrado' });
    res.status(200).json({ message: 'Proveedor obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener proveedor', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await Proveedor.create(req.body);
    res.status(201).json({ message: 'Proveedor creado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear proveedor', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await Proveedor.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Proveedor no encontrado' });
    await data.update(req.body);
    res.status(200).json({ message: 'Proveedor actualizado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar proveedor', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await Proveedor.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Proveedor no encontrado' });
    await data.update({ estado_proveedor: 0 });
    res.status(200).json({ message: 'Proveedor eliminado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar proveedor', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
