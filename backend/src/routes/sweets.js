const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');
const {
  createSweet,
  getSweets,
  getSweet,
  updateSweet,
  deleteSweet,
  searchSweets,
  purchaseSweet,
  restockSweet,
} = require('../controllers/sweetController');

// All routes are protected
router.use(protect);

// @route   POST /api/sweets
// @desc    Create a new sweet
// @access  Protected
router.post('/', createSweet);

// @route   GET /api/sweets/search
// @desc    Search sweets by name, category, and price range
// @access  Protected
router.get('/search', searchSweets);

// @route   GET /api/sweets
// @desc    Get all sweets
// @access  Protected
router.get('/', getSweets);

// @route   GET /api/sweets/:id
// @desc    Get single sweet by ID
// @access  Protected
router.get('/:id', getSweet);

// @route   PUT /api/sweets/:id
// @desc    Update sweet
// @access  Protected
router.put('/:id', updateSweet);

// @route   POST /api/sweets/:id/purchase
// @desc    Purchase sweet (reduce quantity)
// @access  Protected
router.post('/:id/purchase', purchaseSweet);

// @route   POST /api/sweets/:id/restock
// @desc    Restock sweet (increase quantity)
// @access  Protected (Admin only)
router.post('/:id/restock', admin, restockSweet);

// @route   DELETE /api/sweets/:id
// @desc    Delete sweet
// @access  Protected (Admin only)
router.delete('/:id', admin, deleteSweet);

module.exports = router;

