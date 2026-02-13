const express = require('express');
const { body, param } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const apiManifest = require('../docs/apiManifest');

const router = express.Router();

const getParamNames = (path) => {
  const matches = path.match(/:([A-Za-z0-9_]+)/g) || [];
  return matches.map((m) => m.slice(1));
};

const buildMiddlewares = (endpoint) => {
  const middlewares = [];

  if (endpoint.auth) middlewares.push(protect);
  if (endpoint.role) middlewares.push(authorize(endpoint.role));

  const validators = [];
  getParamNames(endpoint.path).forEach((name) => {
    validators.push(param(name).trim().notEmpty().withMessage(`${name} is required`));
  });

  if (['post', 'put', 'patch'].includes(endpoint.method) && endpoint.path !== '/payments/webhook') {
    validators.push(
      body().custom((value) => {
        if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length === 0) {
          throw new Error('Request body is required');
        }
        return true;
      })
    );
  }

  if (validators.length) {
    middlewares.push(validators, validate);
  }

  middlewares.push((req, res) => {
    res.json({
      success: true,
      message: `${endpoint.method.toUpperCase()} /api${endpoint.path} created`,
      data: {
        endpoint: `/api${endpoint.path}`,
        method: endpoint.method.toUpperCase(),
        authRequired: Boolean(endpoint.auth),
        roleRequired: endpoint.role || null
      }
    });
  });

  return middlewares;
};

apiManifest.forEach((endpoint) => {
  router[endpoint.method](endpoint.path, ...buildMiddlewares(endpoint));
});

module.exports = router;
