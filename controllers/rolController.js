const { Rol, RolPermiso, Permiso, sequelize } = require('../models');

/**
 * Obtiene todos los roles activos junto con sus permisos asociados.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con lista de roles
 */
const getAll = async (req, res) => {
  try {
    const data = await Rol.findAll({
      where: { estado_rol: 1 },
      include: [{
        model: RolPermiso,
        as: 'rolPermisos',
        where: { estado_rol_permiso: 1 },
        required: false,
        include: [{
          model: Permiso,
          as: 'permiso'
        }]
      }]
    });
    res.status(200).json({ message: 'Roles obtenidos correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener roles', error: error.message });
  }
};

/**
 * Obtiene un rol específico por ID con sus permisos.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el rol
 */
const getById = async (req, res) => {
  try {
    const data = await Rol.findByPk(req.params.id, {
      include: [{
        model: RolPermiso,
        as: 'rolPermisos',
        where: { estado_rol_permiso: 1 },
        required: false,
        include: [{
          model: Permiso,
          as: 'permiso'
        }]
      }]
    });
    if (!data) return res.status(404).json({ message: 'Rol no encontrado' });
    res.status(200).json({ message: 'Rol obtenido correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener rol', error: error.message });
  }
};

/**
 * Crea un nuevo rol y vincula automáticamente los permisos si se especifican.
 * @param {Object} req - Petición HTTP (body con nombre_rol y array de permisos)
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el rol creado
 */
const create = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { nombre_rol, permisos } = req.body;
    const rol = await Rol.create({ nombre_rol }, { transaction: t });

    // Si se enviaron permisos, crear las relaciones
    if (permisos && Array.isArray(permisos) && permisos.length > 0) {
      const rolPermisos = permisos.map(id_permiso => ({
        id_rol: rol.id_rol,
        id_permiso
      }));
      await RolPermiso.bulkCreate(rolPermisos, { transaction: t });
    }

    await t.commit();

    // Recargar con permisos
    const data = await Rol.findByPk(rol.id_rol, {
      include: [{
        model: RolPermiso,
        as: 'rolPermisos',
        required: false,
        include: [{ model: Permiso, as: 'permiso' }]
      }]
    });

    res.status(201).json({ message: 'Rol creado correctamente', data });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: 'Error al crear rol', error: error.message });
  }
};

/**
 * Actualiza el nombre del rol y sincroniza sus permisos.
 * Utiliza una transacción para asegurar la consistencia.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con el rol actualizado
 */
const update = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const data = await Rol.findByPk(req.params.id);
    if (!data) {
      await t.rollback();
      return res.status(404).json({ message: 'Rol no encontrado' });
    }

    const { nombre_rol, permisos } = req.body;
    
    if (nombre_rol) {
      await data.update({ nombre_rol }, { transaction: t });
    }

    // Si se enviaron permisos, sincronizar
    if (permisos && Array.isArray(permisos)) {
      // Desactivar todos los permisos actuales del rol
      await RolPermiso.update(
        { estado_rol_permiso: 0 },
        { where: { id_rol: req.params.id }, transaction: t }
      );

      // Crear/reactivar los permisos seleccionados
      for (const id_permiso of permisos) {
        const [rolPermiso, created] = await RolPermiso.findOrCreate({
          where: { id_rol: req.params.id, id_permiso },
          defaults: { id_rol: req.params.id, id_permiso, estado_rol_permiso: 1 },
          transaction: t
        });
        if (!created) {
          await rolPermiso.update({ estado_rol_permiso: 1 }, { transaction: t });
        }
      }
    }

    await t.commit();

    // Recargar con permisos
    const updated = await Rol.findByPk(req.params.id, {
      include: [{
        model: RolPermiso,
        as: 'rolPermisos',
        where: { estado_rol_permiso: 1 },
        required: false,
        include: [{ model: Permiso, as: 'permiso' }]
      }]
    });

    res.status(200).json({ message: 'Rol actualizado correctamente', data: updated });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: 'Error al actualizar rol', error: error.message });
  }
};

/**
 * Elimina (soft delete) un rol cambiando su estado a 0.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con mensaje de éxito
 */
const remove = async (req, res) => {
  try {
    const data = await Rol.findByPk(req.params.id);
    if (!data) return res.status(404).json({ message: 'Rol no encontrado' });
    await data.update({ estado_rol: 0 });
    res.status(200).json({ message: 'Rol eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar rol', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
