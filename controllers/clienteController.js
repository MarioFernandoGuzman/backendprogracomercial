const { Cliente } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await Cliente.findAll({ where: { estado_cliente: 1 } });
    res.status(200).json({ message: 'Clientes obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener clientes', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await Cliente.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Cliente no encontrado' });
    res.status(200).json({ message: 'Cliente obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener cliente', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = await Cliente.create(req.body);
    res.status(201).json({ message: 'Cliente creado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear cliente', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await Cliente.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Cliente no encontrado' });
    await data.update(req.body);
    res.status(200).json({ message: 'Cliente actualizado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar cliente', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await Cliente.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Cliente no encontrado' });
    await data.update({ estado_cliente: 0 });
    res.status(200).json({ message: 'Cliente eliminado correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar cliente', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
