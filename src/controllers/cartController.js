const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { asyncHandler } = require('../middleware/errorHandler');

const calculateSummary = (items) => {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  return { subtotal, totalItems: items.reduce((sum, item) => sum + item.quantity, 0) };
};

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate('items.product', 'name slug price stock images');
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
    cart = await cart.populate('items.product', 'name slug price stock images');
  }
  return cart;
};

const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const summary = calculateSummary(cart.items);
  res.json({ success: true, data: { cart, summary } });
});

const addItem = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);

  if (!product || !product.isActive) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (product.stock < quantity) {
    res.status(400);
    throw new Error('Insufficient product stock');
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  const existingItem = cart.items.find((item) => item.product.toString() === productId);
  if (existingItem) {
    existingItem.quantity += Number(quantity);
    existingItem.unitPrice = product.price;
  } else {
    cart.items.push({ product: productId, quantity: Number(quantity), unitPrice: product.price });
  }

  await cart.save();

  cart = await cart.populate('items.product', 'name slug price stock images');
  const summary = calculateSummary(cart.items);
  res.json({ success: true, message: 'Item added to cart', data: { cart, summary } });
});

const updateItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const { productId } = req.params;

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const item = cart.items.find((i) => i.product.toString() === productId);
  if (!item) {
    res.status(404);
    throw new Error('Item not found in cart');
  }

  if (quantity <= 0) {
    cart.items = cart.items.filter((i) => i.product.toString() !== productId);
  } else {
    const product = await Product.findById(productId);
    if (!product || product.stock < quantity) {
      res.status(400);
      throw new Error('Invalid quantity for available stock');
    }
    item.quantity = Number(quantity);
    item.unitPrice = product.price;
  }

  await cart.save();

  const populated = await cart.populate('items.product', 'name slug price stock images');
  const summary = calculateSummary(populated.items);
  res.json({ success: true, data: { cart: populated, summary } });
});

const removeItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  cart.items = cart.items.filter((i) => i.product.toString() !== productId);
  await cart.save();

  const populated = await cart.populate('items.product', 'name slug price stock images');
  const summary = calculateSummary(populated.items);
  res.json({ success: true, message: 'Item removed', data: { cart: populated, summary } });
});

const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  await cart.save();
  res.json({ success: true, message: 'Cart cleared', data: { cart, summary: { subtotal: 0, totalItems: 0 } } });
});

module.exports = { getCart, addItem, updateItem, removeItem, clearCart };
