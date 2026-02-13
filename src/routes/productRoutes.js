const express = require('express');
const { body } = require('express-validator');
const {
  createProduct,
  getProducts,
  getProductBySlug,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

router
  .route('/')
  .get(getProducts)
  .post(
    protect,
    authorize('admin'),
    [
      body('name').trim().notEmpty().withMessage('Product name is required'),
      body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
      body('stock').optional().isInt({ min: 0 }).withMessage('Stock cannot be negative'),
      body('category').notEmpty().withMessage('Category id is required')
    ],
    validate,
    createProduct
  );

router.get('/:slug', getProductBySlug);

router
  .route('/id/:id')
  .patch(protect, authorize('admin'), updateProduct)
  .delete(protect, authorize('admin'), deleteProduct);

module.exports = router;
