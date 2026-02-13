const slugify = require('slugify');
const Category = require('../models/Category');
const { asyncHandler } = require('../middleware/errorHandler');

const createCategory = asyncHandler(async (req, res) => {
  const { name } = req.body;
  const slug = slugify(name, { lower: true, strict: true });

  const exists = await Category.findOne({ slug });
  if (exists) {
    res.status(409);
    throw new Error('Category already exists');
  }

  const category = await Category.create({ name, slug });
  res.status(201).json({ success: true, data: category });
});

const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 });
  res.json({ success: true, count: categories.length, data: categories });
});

module.exports = { createCategory, getCategories };
