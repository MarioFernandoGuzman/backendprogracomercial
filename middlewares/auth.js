const jwt = require('jsonwebtoken');
const { Usuario, Rol, RolPermiso, Permiso } = require('../models');

// Middleware de autenticación: verifica JWT
const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token de autenticación requerido' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Obtener usuario con rol y permisos
    const usuario = await Usuario.findByPk(decoded.id_usuario, {
      attributes: { exclude: ['password'] },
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

    if (!usuario || usuario.estado_usuario !== 1) {
      return res.status(401).json({ message: 'Usuario no válido o desactivado' });
    }

    // Extraer nombres de permisos para fácil verificación
    const permisos = usuario.rol?.rolPermisos?.map(rp => rp.permiso?.nombre_permiso).filter(Boolean) || [];

    req.user = {
      id_usuario: usuario.id_usuario,
      usuario: usuario.usuario,
      nombre_usuario: usuario.nombre_usuario,
      id_rol: usuario.id_rol,
      rol: usuario.rol,
      permisos
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expirado' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Token inválido' });
    }
    return res.status(500).json({ message: 'Error de autenticación', error: error.message });
  }
};

// Middleware factory: verifica si el usuario tiene un permiso específico
const checkPermiso = (nombrePermiso) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'No autenticado' });
    }

    if (!req.user.permisos.includes(nombrePermiso)) {
      return res.status(403).json({ message: `No tiene permiso para acceder a: ${nombrePermiso}` });
    }

    next();
  };
};

module.exports = { auth, checkPermiso };
