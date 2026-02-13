const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const checklistRoutes = require('./routes/checklistRoutes');
const openapiSpec = require('./docs/openapi');
const swaggerUi = require('swagger-ui-express');

const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'ok', service: 'quickfynd-backend' });
});

app.get('/api/health/ready', (req, res) => {
  res.json({ success: true, status: 'ready' });
});

app.get('/api/health/live', (req, res) => {
  res.json({ success: true, status: 'live' });
});

app.get('/api/docs.json', (req, res) => {
  res.json(openapiSpec);
});

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.get('/api/v1/health', (req, res) => {
  res.json({ success: true, message: 'QuickFynd API is running' });
});

app.use('/api', checklistRoutes);

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/orders', orderRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
