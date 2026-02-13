const apiManifest = require('./apiManifest');

const toOpenApiPath = (path) => `/api${path.replace(/:([A-Za-z0-9_]+)/g, '{$1}')}`;

const paths = apiManifest.reduce((acc, endpoint) => {
  const path = toOpenApiPath(endpoint.path);
  acc[path] = acc[path] || {};

  const parameters = [];
  const matches = endpoint.path.match(/:([A-Za-z0-9_]+)/g) || [];
  matches.forEach((raw) => {
    const name = raw.slice(1);
    parameters.push({
      in: 'path',
      name,
      required: true,
      schema: { type: 'string' }
    });
  });

  acc[path][endpoint.method] = {
    tags: [endpoint.tag],
    summary: endpoint.summary,
    ...(parameters.length ? { parameters } : {}),
    ...(endpoint.auth ? { security: [{ bearerAuth: [] }] } : {}),
    responses: {
      200: { description: 'Success' },
      400: { description: 'Validation error' },
      401: { description: 'Unauthorized' },
      403: { description: 'Forbidden' },
      500: { description: 'Server error' }
    }
  };

  return acc;
}, {});

module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'QuickFynd API',
    version: '1.0.0',
    description: 'Master backend API checklist for quickfynd.com ecommerce platform'
  },
  servers: [{ url: 'http://localhost:5000' }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  },
  paths
};
