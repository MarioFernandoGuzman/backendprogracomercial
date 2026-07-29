/**
* Fábrica genérica de controladores con sus acciones crud
* Esto es para no repetir las funciones en cada controller
*
* @param {model} Modelo Sequelize
* @param {string} pk llave primaria del modelo
* @param {nombre} nombre nombre del modelo
* @param {string[]} buscables parametros donde se puede filtrar
* @param {array} includes van a ser los modelos con los que esta relacionado
* @param {boolean} estadoCampo va a ser el campo donde vamos a manejar los estados
*
* **/

const factoryController = (Modelo, pk, nombre, buscables = [], includes = [], estadoCampo = null) => {
  return {
    getAll: async (req, res) => {
      try {
        const whereClause = {};
        
        // Si hay estadoCampo, traemos sólo los activos por defecto, a menos que se pidan todos
        if (estadoCampo) {
          whereClause[estadoCampo] = 1;
        }

        const data = await Modelo.findAll({
          where: whereClause,
          include: includes
        });
        
        return res.json({
          success: true,
          data
        });
      } catch (error) {
        console.error(`Error en get all ${nombre}:`, error);
        return res.status(500).json({ success: false, message: `Error al obtener ${nombre}` });
      }
    },

    getById: async (req, res) => {
      try {
        const id = req.params.id;
        const data = await Modelo.findByPk(id, { include: includes });
        
        if (!data) {
          return res.status(404).json({ success: false, message: `${nombre} no encontrado(a)` });
        }
        
        return res.json({
          success: true,
          data
        });
      } catch (error) {
        console.error(`Error en getById ${nombre}:`, error);
        return res.status(500).json({ success: false, message: `Error al obtener ${nombre}` });
      }
    },

    create: async (req, res) => {
      try {
        const data = await Modelo.create(req.body);
        return res.status(201).json({
          success: true,
          message: `${nombre} creado(a) exitosamente`,
          data
        });
      } catch (error) {
        console.error(`Error en create ${nombre}:`, error);
        return res.status(500).json({ success: false, message: `Error al crear ${nombre}` });
      }
    },

    update: async (req, res) => {
      try {
        const id = req.params.id;
        const [updatedRows] = await Modelo.update(req.body, {
          where: { [pk]: id }
        });
        
        if (updatedRows === 0) {
          return res.status(404).json({ success: false, message: `${nombre} no encontrado(a) o sin cambios` });
        }

        const data = await Modelo.findByPk(id);
        return res.json({
          success: true,
          message: `${nombre} actualizado(a) exitosamente`,
          data
        });
      } catch (error) {
        console.error(`Error en update ${nombre}:`, error);
        return res.status(500).json({ success: false, message: `Error al actualizar ${nombre}` });
      }
    },

    delete: async (req, res) => {
      try {
        const id = req.params.id;
        
        if (estadoCampo) {
          // Soft delete
          const [updatedRows] = await Modelo.update({ [estadoCampo]: 0 }, {
            where: { [pk]: id }
          });
          
          if (updatedRows === 0) {
            return res.status(404).json({ success: false, message: `${nombre} no encontrado(a)` });
          }
          
          return res.json({ success: true, message: `${nombre} inactivo(a) exitosamente` });
        } else {
          // Hard delete
          const deletedRows = await Modelo.destroy({
            where: { [pk]: id }
          });
          
          if (deletedRows === 0) {
            return res.status(404).json({ success: false, message: `${nombre} no encontrado(a)` });
          }
          
          return res.json({ success: true, message: `${nombre} eliminado(a) exitosamente` });
        }
      } catch (error) {
        console.error(`Error en delete ${nombre}:`, error);
        return res.status(500).json({ success: false, message: `Error al eliminar ${nombre}` });
      }
    }
  };
};

module.exports = factoryController;
