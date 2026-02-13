const express = require('express');
const { body, param } = require('express-validator');
const { getCart, addItem, updateItem, removeItem, clearCart } = require('../controllers/cartController');
const { protect } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.use(protect);

router.get('/', getCart);

router.post(
  '/items',
  [
    body('productId').isMongoId().withMessage('Valid productId is required'),
    body('quantity').optional().isInt({ min: 1 }).withMessage('Quantity must be at least 1')
  ],
  validate,
  addItem
);

router.patch(
  '/items/:productId',
  [
    param('productId').isMongoId().withMessage('Valid productId is required'),
    body('quantity').isInt({ min: 0 }).withMessage('Quantity must be 0 or more')
  ],
  validate,
  updateItem
);

router.delete('/items/:productId', [param('productId').isMongoId().withMessage('Valid productId is required')], validate, removeItem);
router.delete('/', clearCart);

module.exports = router;
