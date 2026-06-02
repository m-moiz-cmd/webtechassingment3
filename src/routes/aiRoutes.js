const express = require('express');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const {
  getFreeModel,
  getPremiumModel,
  purgeCache,
} = require('../controllers/aiController');

const router = express.Router();

// Accessible by all authenticated users
router.get('/free-model', protect, getFreeModel);

// Accessible by Premium_User and Admin roles only
router.post('/premium-model', protect, restrictTo('Premium_User', 'Admin'), getPremiumModel);

// Accessible by Admin only
router.delete('/purge-cache', protect, restrictTo('Admin'), purgeCache);

module.exports = router;
