const express = require('express');
const { body, param } = require('express-validator');
const { createOrder, getMyOrders, getOrderById, updateOrderStatus } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  [
    body('shippingAddress.fullName').trim().notEmpty().withMessage('Full name is required'),
    body('shippingAddress.phone').trim().notEmpty().withMessage('Phone is required'),
    body('shippingAddress.line1').trim().notEmpty().withMessage('Address line1 is required'),
    body('shippingAddress.city').trim().notEmpty().withMessage('City is required'),
    body('shippingAddress.state').trim().notEmpty().withMessage('State is required'),
    body('shippingAddress.postalCode').trim().notEmpty().withMessage('Postal code is required'),
    body('shippingAddress.country').trim().notEmpty().withMessage('Country is required'),
    body('paymentMethod').optional().isIn(['cod', 'card', 'upi']).withMessage('Invalid payment method')
  ],
  validate,
  createOrder
);

router.get('/my', getMyOrders);
router.get('/:id', [param('id').isMongoId().withMessage('Valid order id is required')], validate, getOrderById);
router.patch(
  '/:id/status',
  authorize('admin'),
  [
    param('id').isMongoId().withMessage('Valid order id is required'),
    body('status')
      .optional()
      .isIn(['placed', 'confirmed', 'shipped', 'delivered', 'cancelled'])
      .withMessage('Invalid order status'),
    body('paymentStatus').optional().isIn(['pending', 'paid', 'failed']).withMessage('Invalid payment status')
  ],
  validate,
  updateOrderStatus
);

module.exports = router;
