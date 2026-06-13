const router = require('express').Router();
const { saveMarks, getMyMarks, getAnalytics } = require('../controllers/marksController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, adminOnly, saveMarks);
router.get('/my', protect, getMyMarks);
router.get('/analytics', protect, adminOnly, getAnalytics);

module.exports = router;