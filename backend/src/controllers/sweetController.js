const Sweet = require('../models/Sweet');

// @desc    Create a new sweet
// @route   POST /api/sweets
// @access  Protected
const createSweet = async (req, res, next) => {
  try {
    const { name, category, price, quantity } = req.body;

    // Create new sweet
    const sweet = await Sweet.create({
      name,
      category,
      price,
      quantity,
    });

    res.status(201).json({
      success: true,
      message: 'Sweet created successfully',
      data: sweet,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all sweets
// @route   GET /api/sweets
// @access  Protected
const getSweets = async (req, res, next) => {
  try {
    const sweets = await Sweet.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: sweets.length,
      data: sweets,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single sweet by ID
// @route   GET /api/sweets/:id
// @access  Protected
const getSweet = async (req, res, next) => {
  try {
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        error: 'Sweet not found',
      });
    }

    res.status(200).json({
      success: true,
      data: sweet,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update sweet
// @route   PUT /api/sweets/:id
// @access  Protected
const updateSweet = async (req, res, next) => {
  try {
    const { name, category, price, quantity } = req.body;

    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        error: 'Sweet not found',
      });
    }

    // Update fields
    if (name !== undefined) sweet.name = name;
    if (category !== undefined) sweet.category = category;
    if (price !== undefined) sweet.price = price;
    if (quantity !== undefined) {
      if (quantity < 0) {
        return res.status(400).json({
          success: false,
          error: 'Quantity cannot be negative',
        });
      }
      sweet.quantity = quantity;
    }

    await sweet.save();

    res.status(200).json({
      success: true,
      message: 'Sweet updated successfully',
      data: sweet,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete sweet
// @route   DELETE /api/sweets/:id
// @access  Protected (Admin only)
const deleteSweet = async (req, res, next) => {
  try {
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        error: 'Sweet not found',
      });
    }

    await sweet.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Sweet deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search sweets by name, category, and price range
// @route   GET /api/sweets/search
// @access  Protected
const searchSweets = async (req, res, next) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;

    // Build query object
    const query = {};

    // Search by name (case-insensitive partial match)
    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    // Search by category (case-insensitive exact match)
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    // Search by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) {
        query.price.$gte = Number(minPrice);
      }
      if (maxPrice) {
        query.price.$lte = Number(maxPrice);
      }
    }

    const sweets = await Sweet.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: sweets.length,
      data: sweets,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Purchase sweet (reduce quantity)
// @route   POST /api/sweets/:id/purchase
// @access  Protected
const purchaseSweet = async (req, res, next) => {
  try {
    const { quantity: purchaseQuantity } = req.body;

    if (!purchaseQuantity || purchaseQuantity <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Purchase quantity must be greater than 0',
      });
    }

    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        error: 'Sweet not found',
      });
    }

    // Check if sufficient quantity is available
    if (sweet.quantity < purchaseQuantity) {
      return res.status(400).json({
        success: false,
        error: `Insufficient quantity. Available: ${sweet.quantity}, Requested: ${purchaseQuantity}`,
      });
    }

    // Reduce quantity
    sweet.quantity -= purchaseQuantity;

    // Ensure quantity never becomes negative (extra safety check)
    if (sweet.quantity < 0) {
      sweet.quantity = 0;
    }

    await sweet.save();

    res.status(200).json({
      success: true,
      message: 'Purchase successful',
      data: {
        sweet,
        purchasedQuantity: purchaseQuantity,
        remainingQuantity: sweet.quantity,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Restock sweet (increase quantity)
// @route   POST /api/sweets/:id/restock
// @access  Protected (Admin only)
const restockSweet = async (req, res, next) => {
  try {
    const { quantity: restockQuantity } = req.body;

    if (!restockQuantity || restockQuantity <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Restock quantity must be greater than 0',
      });
    }

    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        error: 'Sweet not found',
      });
    }

    // Increase quantity
    sweet.quantity += restockQuantity;

    await sweet.save();

    res.status(200).json({
      success: true,
      message: 'Restock successful',
      data: {
        sweet,
        restockedQuantity: restockQuantity,
        newQuantity: sweet.quantity,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSweet,
  getSweets,
  getSweet,
  updateSweet,
  deleteSweet,
  searchSweets,
  purchaseSweet,
  restockSweet,
};

