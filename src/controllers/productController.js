const slugify = require('slugify');
const Product = require('../models/Product');
const { asyncHandler } = require('../middleware/errorHandler');

const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock, category, images } = req.body;
  const slug = slugify(name, { lower: true, strict: true });

  const exists = await Product.findOne({ slug });
  if (exists) {
    res.status(409);
    throw new Error('Product already exists');
  }

  const product = await Product.create({
    name,
    slug,
    description,
    price,
    stock,
    category,
    images: images || []
  });

  res.status(201).json({ success: true, data: product });
});

const getProducts = asyncHandler(async (req, res) => {
  const { search, category, page = 1, limit = 10 } = req.query;

  const filter = { isActive: true };
  if (search) {
    filter.name = { $regex: search, $options: 'i' };
  }
  if (category) {
    filter.category = category;
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Product.countDocuments(filter)
  ]);

  res.json({
    success: true,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    total,
    data: products
  });
});

const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug }).populate('category', 'name slug');
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json({ success: true, data: product });
});

const updateProduct = asyncHandler(async (req, res) => {
  const updates = { ...req.body };

  if (updates.name) {
    updates.slug = slugify(updates.name, { lower: true, strict: true });
  }

  const product = await Product.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({ success: true, data: product });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  product.isActive = false;
  await product.save();

  res.json({ success: true, message: 'Product removed' });
});

module.exports = {
  createProduct,
  getProducts,
  getProductBySlug,
  updateProduct,
  deleteProduct
};
