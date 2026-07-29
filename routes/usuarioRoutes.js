const router = require('express').Router();
const controller = require('../controllers/usuarioController');
const { auth } = require('../middlewares/auth');

// Ruta pública
router.post('/login', controller.login);

// Rutas protegidas
router.get('/profile', auth, controller.getProfile);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
