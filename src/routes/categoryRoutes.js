const express = require('express');
const { body } = require('express-validator');
const { createCategory, getCategories } = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

router
  .route('/')
  .get(getCategories)
  .post(
    protect,
    authorize('admin'),
    [body('name').trim().notEmpty().withMessage('Category name is required')],
    validate,
    createCategory
  );

module.exports = router;
