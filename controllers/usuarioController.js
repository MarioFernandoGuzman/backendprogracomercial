const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario, Rol, RolPermiso, Permiso } = require('../models');

/**
 * Obtiene todos los usuarios activos del sistema.
 * Excluye la contraseña de los resultados por seguridad.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con lista de usuarios
 */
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

/**
 * Obtiene un usuario específico por su llave primaria.
 * @param {Object} req - Petición HTTP (req.params.id)
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el usuario o error 404
 */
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

/**
 * Crea un nuevo usuario.
 * Hashea la contraseña automáticamente usando bcryptjs antes de guardar.
 * @param {Object} req - Petición HTTP con datos del usuario
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el usuario creado (sin contraseña)
 */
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

/**
 * Actualiza un usuario existente.
 * Si se envía una nueva contraseña, la hashea antes de guardar.
 * @param {Object} req - Petición HTTP con datos a actualizar
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el usuario actualizado
 */
const update = async (req, res) => {
  try {
    const data = await Usuario.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Usuario no encontrado' });
    const body = { ...req.body };
    if (body.password) {
      body.password = bcrypt.hashSync(body.password, 10);
    } else {
      delete body.password;
    }
    await data.update(body);
    const { password, ...userData } = data.toJSON();
    res.status(200).json({ message: 'Usuario actualizado correctamente', data: userData });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar usuario', error: error.message });
  }
};

/**
 * Realiza un Soft Delete (Baja lógica) del usuario.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con mensaje de éxito
 */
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

/**
 * Inicia sesión en el sistema.
 * Compara la contraseña en texto plano con el hash.
 * Genera un token JWT y adjunta los permisos del rol.
 * @param {Object} req - Petición HTTP con usuario y password
 * @param {Object} res - Respuesta HTTP con token y permisos
 */
const login = async (req, res) => {
  try {
    const { usuario, password } = req.body;
    const data = await Usuario.findOne({
      where: { usuario, estado_usuario: 1 },
      include: [{
        model: Rol,
        as: 'rol',
        include: [{
          model: RolPermiso,
          as: 'rolPermisos',
          where: { estado_rol_permiso: 1 },
          required: false,
          include: [{
            model: Permiso,
            as: 'permiso',
            where: { estado_permiso: 1 },
            required: false
          }]
        }]
      }]
    });

    if (!data) return res.status(404).json({ message: 'Usuario no encontrado' });

    const validPassword = bcrypt.compareSync(password, data.password);
    if (!validPassword) return res.status(401).json({ message: 'Contraseña incorrecta' });

    // Generar JWT
    const token = jwt.sign(
      {
        id_usuario: data.id_usuario,
        usuario: data.usuario,
        nombre_usuario: data.nombre_usuario,
        id_rol: data.id_rol
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Extraer permisos
    const permisos = data.rol?.rolPermisos?.map(rp => rp.permiso?.nombre_permiso).filter(Boolean) || [];

    const { password: _, ...userData } = data.toJSON();

    res.status(200).json({
      message: 'Inicio de sesión exitoso',
      data: userData,
      token,
      permisos
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al iniciar sesión', error: error.message });
  }
};

/**
 * Obtiene el perfil del usuario actual (extraído desde el JWT).
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 */
const getProfile = async (req, res) => {
  try {
    res.status(200).json({
      message: 'Perfil obtenido correctamente',
      data: req.user
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener perfil', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove, login, getProfile };
