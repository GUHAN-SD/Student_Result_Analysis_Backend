const router = require('express').Router();
const { getAllStudents, addStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, adminOnly, getAllStudents);
router.post('/', protect, adminOnly, addStudent);
router.put('/:regNo', protect, adminOnly, updateStudent);
router.delete('/:regNo', protect, adminOnly, deleteStudent);

module.exports = router;