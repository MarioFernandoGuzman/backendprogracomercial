const { Venta, DetalleVenta, DetalleMetodoPago, Usuario, Cliente, Medicamento, MetodoPago, Lote, sequelize } = require('../models');
const { Op } = require('sequelize');

/**
 * Obtiene todas las ventas registradas con cliente, usuario, detalles y métodos de pago.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con lista de ventas
 */
const getAll = async (req, res) => {
  try {
    const data = await Venta.findAll({
      where: { estado_venta: 1 },
      include: [
        { model: Usuario, as: 'usuario' },
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }, { model: Lote, as: 'lote' }] },
        { model: DetalleMetodoPago, as: 'metodosPago', include: [{ model: MetodoPago, as: 'metodoPago' }] }
      ]
    });
    res.status(200).json({ message: 'Ventas obtenidas correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener ventas', error: error.message });
  }
};

/**
 * Obtiene una venta específica por ID y todos sus detalles.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con la venta
 */
const getById = async (req, res) => {
  try {
    const data = await Venta.findByPk(req.params.id, {
      include: [
        { model: Usuario, as: 'usuario' },
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }, { model: Lote, as: 'lote' }] },
        { model: DetalleMetodoPago, as: 'metodosPago', include: [{ model: MetodoPago, as: 'metodoPago' }] }
      ]
    });
    if (!data) return res.status(404).json({ message: 'Venta no encontrada' });
    res.status(200).json({ message: 'Venta obtenida correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener venta', error: error.message });
  }
};

/**
 * Registra una nueva Venta (Transacción).
 * - Valida stock y vencimiento de Lotes.
 * - Aplica política FIFO de extracción.
 * - Calcula automáticamente precios normales/mayoristas.
 * - Compara totales vs. métodos de pago declarados.
 * - Descuenta stock de Lote y Total de Medicamento.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con la venta creada
 */
const create = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const id_usuario = req.user.id_usuario; // Extraido del token JWT
    const { id_cliente, detalles, metodosPago } = req.body;
    
    let total_venta = 0;
    const detallesCalculados = [];

    // 1. Validar existencias y lotes por cada detalle
    for (const d of detalles) {
      const med = await Medicamento.findByPk(d.id_medicamento, { transaction: t });
      if (!med) throw new Error(`Medicamento ${d.id_medicamento} no encontrado`);
      
      if (med.existencia_total_medicamento < d.cantidad_detalle_venta) {
        throw new Error(`Stock insuficiente para ${med.nombre_medicamento}. Requerido: ${d.cantidad_detalle_venta}, Disponible: ${med.existencia_total_medicamento}`);
      }
      
      // Calcular precio según mayorista
      let precio = parseFloat(med.precio_venta);
      if (d.cantidad_detalle_venta >= med.cantidad_por_paquete) {
        precio = parseFloat(med.precio_mayorista);
      }
      
      const subtotal = precio * d.cantidad_detalle_venta;
      total_venta += subtotal;
      
      // Manejar Lotes (FIFO: no vencidos)
      const lotes = await Lote.findAll({
        where: { 
          id_medicamento: med.id_medicamento, 
          estado_lote: 1, 
          existencia_lote: { [Op.gt]: 0 },
          fecha_vencimiento: { [Op.gt]: new Date() }
        },
        order: [['fecha_vencimiento', 'ASC']],
        transaction: t
      });
      
      let cantidadFaltante = d.cantidad_detalle_venta;
      for (const lote of lotes) {
        if (cantidadFaltante <= 0) break;
        
        const cantidadAExtraer = Math.min(cantidadFaltante, lote.existencia_lote);
        cantidadFaltante -= cantidadAExtraer;
        
        detallesCalculados.push({
          id_medicamento: med.id_medicamento,
          id_lote: lote.id_lote,
          cantidad_detalle_venta: cantidadAExtraer,
          subtotal_detalle_venta: precio * cantidadAExtraer
        });
        
        await lote.decrement('existencia_lote', { by: cantidadAExtraer, transaction: t });
      }
      
      if (cantidadFaltante > 0) {
        throw new Error(`No hay suficientes lotes vigentes para cubrir ${med.nombre_medicamento}`);
      }
      
      // Actualizar stock general
      await med.decrement('existencia_total_medicamento', { by: d.cantidad_detalle_venta, transaction: t });
    }

    // 2. Validar métodos de pago
    const totalPagado = metodosPago.reduce((sum, m) => sum + parseFloat(m.cantidad_detalle_metodos_pago || 0), 0);
    if (Math.abs(totalPagado - total_venta) > 0.01) {
      throw new Error(`El total de los métodos de pago (Q${totalPagado.toFixed(2)}) no coincide con el total calculado de la venta (Q${total_venta.toFixed(2)})`);
    }

    // 3. Crear Venta
    const venta = await Venta.create({ id_usuario, id_cliente, total_venta }, { transaction: t });

    // 4. Crear Detalles (Lotes)
    for (const d of detallesCalculados) {
      await DetalleVenta.create({
        id_venta: venta.id_venta,
        ...d
      }, { transaction: t });
    }

    // 5. Crear Pagos
    for (const m of metodosPago) {
      await DetalleMetodoPago.create({
        id_venta: venta.id_venta,
        id_metodo_pago: m.id_metodo_pago,
        cantidad_detalle_metodos_pago: m.cantidad_detalle_metodos_pago
      }, { transaction: t });
    }

    await t.commit();

    const data = await Venta.findByPk(venta.id_venta, {
      include: [
        { model: Usuario, as: 'usuario' },
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] },
        { model: DetalleMetodoPago, as: 'metodosPago', include: [{ model: MetodoPago, as: 'metodoPago' }] }
      ]
    });
    res.status(201).json({ message: 'Venta creada correctamente', data });
  } catch (error) {
    await t.rollback();
    res.status(400).json({ message: error.message || 'Error al crear venta' });
  }
};

/**
 * Actualiza los datos de una venta (generalmente no usado directamente por el cajero).
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con confirmación
 */
const update = async (req, res) => {
  res.status(405).json({ message: 'Las ventas no pueden ser actualizadas, solo anuladas' });
};

const anular = async (req, res) => {
  if (req.user.rol.nombre_rol !== 'Administrador') {
    return res.status(403).json({ message: 'No tiene permisos para anular ventas' });
  }

  const t = await sequelize.transaction();
  try {
    const venta = await Venta.findByPk(req.params.id, {
      include: [{ model: DetalleVenta, as: 'detalles' }],
      transaction: t
    });
    if (!venta) throw new Error('Venta no encontrada');
    if (venta.estado_venta === 0) throw new Error('La venta ya está anulada');

    await venta.update({ estado_venta: 0 }, { transaction: t });

    // Reintegrar stock
    for (const d of venta.detalles) {
      if (d.id_lote) {
        const lote = await Lote.findByPk(d.id_lote, { transaction: t });
        if (lote) await lote.increment('existencia_lote', { by: d.cantidad_detalle_venta, transaction: t });
      }
      const med = await Medicamento.findByPk(d.id_medicamento, { transaction: t });
      if (med) await med.increment('existencia_total_medicamento', { by: d.cantidad_detalle_venta, transaction: t });
    }

    await t.commit();
    res.status(200).json({ message: 'Venta anulada correctamente y existencias reintegradas', data: venta });
  } catch (error) {
    await t.rollback();
    res.status(400).json({ message: error.message || 'Error al anular venta' });
  }
};

/**
 * Anulación de Venta (Transacción).
 * Sólo el Administrador puede anular.
 * Repone el inventario descontado a sus Lotes de origen y al Medicamento global.
 * @param {Object} req - Petición HTTP
 * @param {Object} res - Respuesta HTTP
 * @returns {Object} JSON con la confirmación
 */
const remove = async (req, res) => {
  // Redirigir a anular (delete request)
  return anular(req, res);
};

module.exports = { getAll, getById, create, update, delete: remove, anular };
