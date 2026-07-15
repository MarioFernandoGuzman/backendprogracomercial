const router = require('express').Router();
const controller = require('../controllers/usuarioController');

router.post('/login', controller.login);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
