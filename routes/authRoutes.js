const router = require('express').Router();
const { studentLogin, adminLogin } = require('../controllers/authController');

router.post('/student-login', studentLogin);
router.post('/admin-login', adminLogin);

module.exports = router;