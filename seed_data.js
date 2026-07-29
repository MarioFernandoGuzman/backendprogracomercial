const bcrypt = require('bcryptjs');
const { 
  sequelize, 
  Presentacion, 
  CasaMedica, 
  Rol, 
  Cliente, 
  MetodoPago, 
  Proveedor, 
  Medicamento, 
  Lote, 
  Usuario, 
  Compra, 
  DetalleCompra, 
  Venta, 
  DetalleVenta, 
  DetalleMetodoPago,
  Permiso,
  RolPermiso
} = require('./models');

async function seedData() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a la base de datos...');

    // 1. Roles (Vendedor)
    let rolVendedor = await Rol.findOne({ where: { nombre_rol: 'Vendedor' } });
    if (!rolVendedor) {
      rolVendedor = await Rol.create({ nombre_rol: 'Vendedor' });
    }

    // Dar permisos básicos al vendedor (ventas, clientes, medicamentos)
    const permisosVendedor = await Permiso.findAll({
      where: { nombre_permiso: ['ventas', 'clientes', 'medicamentos'] }
    });
    for (const p of permisosVendedor) {
      await RolPermiso.findOrCreate({
        where: { id_rol: rolVendedor.id_rol, id_permiso: p.id_permiso },
        defaults: { estado_rol_permiso: 1 }
      });
    }

    // 2. Usuarios (Crear un vendedor)
    const passVendedor = bcrypt.hashSync('vendedor123', 10);
    const [userVendedor] = await Usuario.findOrCreate({
      where: { usuario: 'vendedor' },
      defaults: {
        nombre_usuario: 'Juan Pérez (Vendedor)',
        password: passVendedor,
        correo_usuario: 'juan@farmacia.com',
        dpi_usuario: '9876543210101',
        id_rol: rolVendedor.id_rol
      }
    });

    // 3. Clientes
    const clientesData = [
      { nombre_cliente: 'Consumidor Final', ni_cliente: 'CF' },
      { nombre_cliente: 'María Gómez', ni_cliente: '1234567-8' },
      { nombre_cliente: 'Carlos Rodríguez', ni_cliente: '8765432-1' }
    ];
    for (const c of clientesData) {
      await Cliente.findOrCreate({ where: { nombre_cliente: c.nombre_cliente }, defaults: c });
    }
    const clientes = await Cliente.findAll();

    // 4. Métodos de Pago
    const metodosData = [
      { nombre_metodo_pago: 'Efectivo', cuenta_metodo_pago: 'Caja 1' },
      { nombre_metodo_pago: 'Tarjeta de Crédito', cuenta_metodo_pago: 'POS Visa/MC' },
      { nombre_metodo_pago: 'Transferencia', cuenta_metodo_pago: 'Banco Industrial' }
    ];
    for (const m of metodosData) {
      await MetodoPago.findOrCreate({ where: { nombre_metodo_pago: m.nombre_metodo_pago }, defaults: m });
    }
    const metodos = await MetodoPago.findAll();

    // 5. Presentaciones
    const presData = ['Tableta', 'Jarabe', 'Inyectable', 'Crema'];
    for (const p of presData) {
      await Presentacion.findOrCreate({ where: { nombre_presentacion: p }, defaults: { nombre_presentacion: p } });
    }
    const presentaciones = await Presentacion.findAll();

    // 6. Casas Médicas
    const casasData = ['Bayer', 'Pfizer', 'Novartis'];
    for (const c of casasData) {
      await CasaMedica.findOrCreate({ where: { nombre_casa_medica: c }, defaults: { nombre_casa_medica: c } });
    }
    const casas = await CasaMedica.findAll();

    // 7. Proveedores
    const provData = [
      { nombre_proveedor: 'Distribuidora Bayer', telefono_proveedor: '2222-3333', direccion_proveedor: 'Ciudad', correo_proveedor: 'dist@bayer.com', id_casa_medica: casas[0].id_casa_medica },
      { nombre_proveedor: 'Farmacéutica Pfizer', telefono_proveedor: '4444-5555', direccion_proveedor: 'Zona 10', correo_proveedor: 'ventas@pfizer.com', id_casa_medica: casas[1].id_casa_medica }
    ];
    for (const p of provData) {
      await Proveedor.findOrCreate({ where: { nombre_proveedor: p.nombre_proveedor }, defaults: p });
    }
    const proveedores = await Proveedor.findAll();

    // 8. Medicamentos
    const medData = [
      { nombre_medicamento: 'Aspirina 500mg', codigo_barras_medicamento: '740123456', cantidad_por_paquete: 100, precio_mayorista: 45.00, precio_minimo: 50.00, precio_venta: 60.00, componente_activo: 'Ácido acetilsalicílico', venta_libre: 1, existencia_total_medicamento: 500, id_presentacion: presentaciones[0].id_presentacion },
      { nombre_medicamento: 'Amoxicilina 250mg/5ml', codigo_barras_medicamento: '740987654', cantidad_por_paquete: 1, precio_mayorista: 25.00, precio_minimo: 30.00, precio_venta: 40.00, componente_activo: 'Amoxicilina', venta_libre: 0, existencia_total_medicamento: 50, id_presentacion: presentaciones[1].id_presentacion },
      { nombre_medicamento: 'Diclofenaco Gel 1%', codigo_barras_medicamento: '740111222', cantidad_por_paquete: 1, precio_mayorista: 15.00, precio_minimo: 20.00, precio_venta: 25.00, componente_activo: 'Diclofenaco Sódico', venta_libre: 1, existencia_total_medicamento: 100, id_presentacion: presentaciones[3].id_presentacion }
    ];
    for (const m of medData) {
      await Medicamento.findOrCreate({ where: { nombre_medicamento: m.nombre_medicamento }, defaults: m });
    }
    const medicamentos = await Medicamento.findAll();

    // 9. Lotes
    const loteData = [
      { id_medicamento: medicamentos[0].id_medicamento, fecha_produccion: '2025-01-10', fecha_vencimiento: '2028-01-10', precio_lote: 450.00, existencia_lote: 500 },
      { id_medicamento: medicamentos[1].id_medicamento, fecha_produccion: '2025-05-15', fecha_vencimiento: '2027-05-15', precio_lote: 250.00, existencia_lote: 50 },
      { id_medicamento: medicamentos[2].id_medicamento, fecha_produccion: '2025-11-20', fecha_vencimiento: '2029-11-20', precio_lote: 150.00, existencia_lote: 100 }
    ];
    for (const l of loteData) {
      await Lote.findOrCreate({ where: { id_medicamento: l.id_medicamento, fecha_vencimiento: l.fecha_vencimiento }, defaults: l });
    }

    // 10. Compras (simular 2 compras)
    const compra1 = await Compra.create({ id_proveedor: proveedores[0].id_proveedor, total_compra: 450.00 });
    await DetalleCompra.create({ id_compra: compra1.id_compra, id_medicamento: medicamentos[0].id_medicamento, cantidad_compra: 10, subtotal_compra: 450.00 });

    const compra2 = await Compra.create({ id_proveedor: proveedores[1].id_proveedor, total_compra: 250.00 });
    await DetalleCompra.create({ id_compra: compra2.id_compra, id_medicamento: medicamentos[1].id_medicamento, cantidad_compra: 10, subtotal_compra: 250.00 });

    // 11. Ventas (simular 3 ventas)
    const v1 = await Venta.create({ id_usuario: userVendedor.id_usuario, id_cliente: clientes[0].id_cliente, total_venta: 120.00 });
    await DetalleVenta.create({ id_venta: v1.id_venta, id_medicamento: medicamentos[0].id_medicamento, cantidad_detalle_venta: 2, subtotal_detalle_venta: 120.00 });
    await DetalleMetodoPago.create({ id_venta: v1.id_venta, id_metodo_pago: metodos[0].id_metodo_pago, cantidad_detalle_metodos_pago: 120.00 });

    const v2 = await Venta.create({ id_usuario: userVendedor.id_usuario, id_cliente: clientes[1].id_cliente, total_venta: 40.00 });
    await DetalleVenta.create({ id_venta: v2.id_venta, id_medicamento: medicamentos[1].id_medicamento, cantidad_detalle_venta: 1, subtotal_detalle_venta: 40.00 });
    await DetalleMetodoPago.create({ id_venta: v2.id_venta, id_metodo_pago: metodos[1].id_metodo_pago, cantidad_detalle_metodos_pago: 40.00 });

    const v3 = await Venta.create({ id_usuario: userVendedor.id_usuario, id_cliente: clientes[2].id_cliente, total_venta: 85.00 });
    await DetalleVenta.create({ id_venta: v3.id_venta, id_medicamento: medicamentos[0].id_medicamento, cantidad_detalle_venta: 1, subtotal_detalle_venta: 60.00 });
    await DetalleVenta.create({ id_venta: v3.id_venta, id_medicamento: medicamentos[2].id_medicamento, cantidad_detalle_venta: 1, subtotal_detalle_venta: 25.00 });
    await DetalleMetodoPago.create({ id_venta: v3.id_venta, id_metodo_pago: metodos[2].id_metodo_pago, cantidad_detalle_metodos_pago: 85.00 });

    console.log('✅ ¡Población de datos terminada con éxito!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al poblar datos:', error);
    process.exit(1);
  }
}

seedData();
