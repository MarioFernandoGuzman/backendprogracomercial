const { sequelize, Permiso, RolPermiso, Rol } = require('./models');

async function migrate() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a la base de datos...');

    // 1. Alter Proveedor
    try {
      await sequelize.query('ALTER TABLE proveedor ADD COLUMN total_adquirido_proveedor DECIMAL(10,2) DEFAULT 0.00;');
      console.log('✅ Columna total_adquirido_proveedor agregada a Proveedor');
    } catch (err) {
      console.log('⚠️ Columna total_adquirido_proveedor ya existe o hubo error (ignorar si ya existe)');
    }

    // 2. Alter DetalleVenta
    try {
      await sequelize.query('ALTER TABLE detalle_venta ADD COLUMN id_lote INT;');
      await sequelize.query('ALTER TABLE detalle_venta ADD FOREIGN KEY (id_lote) REFERENCES lote(id_lote);');
      console.log('✅ Columna id_lote agregada a DetalleVenta');
    } catch (err) {
      console.log('⚠️ Columna id_lote ya existe o hubo error (ignorar si ya existe)');
    }

    // 3. Permiso Reportes
    const [permiso, created] = await Permiso.findOrCreate({
      where: { nombre_permiso: 'reportes' },
      defaults: {
        nombre_permiso: 'reportes',
        descripcion_permiso: 'Módulo de Reportes',
        estado_permiso: 1
      }
    });

    if (created) {
      console.log('✅ Permiso de reportes creado.');
      // Asignar al admin
      const admin = await Rol.findOne({ where: { nombre_rol: 'Administrador' } });
      if (admin) {
        await RolPermiso.findOrCreate({
          where: { id_rol: admin.id_rol, id_permiso: permiso.id_permiso },
          defaults: { estado_rol_permiso: 1 }
        });
        console.log('✅ Permiso de reportes asignado al Administrador.');
      }
    } else {
      console.log('⚠️ El permiso de reportes ya existe.');
    }

    process.exit(0);
  } catch (err) {
    console.error('Error migrando la BD:', err);
    process.exit(1);
  }
}

migrate();
