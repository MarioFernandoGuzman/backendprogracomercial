const bcrypt = require('bcryptjs');
const { sequelize, Usuario, Rol, RolPermiso, Permiso } = require('./models');

async function createAdmin() {
  try {
    // Conectar a la base de datos
    await sequelize.authenticate();
    console.log('Conectado a la base de datos...');

    // 1. Asegurarnos de que el rol Administrador exista
    let rolAdmin = await Rol.findOne({ where: { nombre_rol: 'Administrador' } });
    if (!rolAdmin) {
      rolAdmin = await Rol.create({ nombre_rol: 'Administrador' });
      console.log('Rol "Administrador" creado.');
    }

    // 2. Asignar todos los permisos activos al rol Administrador
    const permisos = await Permiso.findAll({ where: { estado_permiso: 1 } });
    for (const permiso of permisos) {
      await RolPermiso.findOrCreate({
        where: { id_rol: rolAdmin.id_rol, id_permiso: permiso.id_permiso },
        defaults: { id_rol: rolAdmin.id_rol, id_permiso: permiso.id_permiso, estado_rol_permiso: 1 }
      });
    }
    console.log(`Asignados ${permisos.length} permisos al rol Administrador.`);

    // 3. Crear o actualizar el usuario
    const passwordHash = bcrypt.hashSync('admin123', 10); // Contraseña por defecto: admin123
    
    const [usuario, created] = await Usuario.findOrCreate({
      where: { usuario: 'admin' },
      defaults: {
        nombre_usuario: 'Administrador del Sistema',
        usuario: 'admin',
        password: passwordHash,
        correo_usuario: 'admin@farmacia.com',
        dpi_usuario: '0000000000000',
        id_rol: rolAdmin.id_rol,
        estado_usuario: 1
      }
    });

    if (created) {
      console.log('\n✅ Usuario administrador creado con éxito.');
    } else {
      console.log('\n✅ El usuario "admin" ya existía. Se han actualizado sus credenciales y rol.');
      await usuario.update({
        password: passwordHash,
        id_rol: rolAdmin.id_rol,
        estado_usuario: 1
      });
    }

    console.log('-----------------------------------');
    console.log('🌐 Credenciales de acceso:');
    console.log('👤 Usuario: admin');
    console.log('🔑 Contraseña: admin123');
    console.log('-----------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error al crear el administrador:', error);
    process.exit(1);
  }
}

createAdmin();
