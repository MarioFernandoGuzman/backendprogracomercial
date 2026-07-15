const bcrypt = require('bcryptjs');
const { Usuario, Rol } = require('../models');

const getAll = async (req, res) => {
  try {
    const data = await Usuario.findAll({
      where: { estado_usuario: 1 },
      include: [{ model: Rol, as: 'rol' }],
      attributes: { exclude: ['password'] }
    });
    res.status(200).json({ message: 'Usuarios obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuarios', error: error.message });
  }
};

const getById = async (req, res) => {
  try {
    const data = await Usuario.findByPk(req.params.id, {
      include: [{ model: Rol, as: 'rol' }],
      attributes: { exclude: ['password'] }
    });
    if (!data) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json({ message: 'Usuario obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuario', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const body = { ...req.body };
    body.password = bcrypt.hashSync(body.password, 10);
    const data = await Usuario.create(body);
    const { password, ...userData } = data.toJSON();
    res.status(201).json({ message: 'Usuario creado correctamente', data: userData });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear usuario', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const data = await Usuario.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Usuario no encontrado' });
    const body = { ...req.body };
    if (body.password) {
      body.password = bcrypt.hashSync(body.password, 10);
    }
    await data.update(body);
    const { password, ...userData } = data.toJSON();
    res.status(200).json({ message: 'Usuario actualizado correctamente', data: userData });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar usuario', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const data = await Usuario.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Usuario no encontrado' });
    await data.update({ estado_usuario: 0 });
    res.status(200).json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { usuario, password } = req.body;
    const data = await Usuario.findOne({
      where: { usuario, estado_usuario: 1 },
      include: [{ model: Rol, as: 'rol' }]
    });
    if (!data) return res.status(404).json({ message: 'Usuario no encontrado' });
    const validPassword = bcrypt.compareSync(password, data.password);
    if (!validPassword) return res.status(401).json({ message: 'Contraseña incorrecta' });
    const { password: _, ...userData } = data.toJSON();
    res.status(200).json({ message: 'Inicio de sesión exitoso', data: userData });
  } catch (error) {
    res.status(500).json({ message: 'Error al iniciar sesión', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove, login };
