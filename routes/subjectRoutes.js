const router = require('express').Router();
const { getSubjects, addSubject } = require('../controllers/subjectController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, getSubjects);
router.post('/', protect, adminOnly, addSubject);

module.exports = router;