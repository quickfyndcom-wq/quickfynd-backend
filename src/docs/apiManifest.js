const apiManifest = [
  // 1) System & Health
  { method: 'get', path: '/health', tag: 'System', summary: 'System health' },
  { method: 'get', path: '/health/ready', tag: 'System', summary: 'Readiness check' },
  { method: 'get', path: '/health/live', tag: 'System', summary: 'Liveness check' },

  // 2) Authentication & Access
  { method: 'post', path: '/auth/login', tag: 'Authentication', summary: 'Login' },
  { method: 'post', path: '/auth/logout', tag: 'Authentication', summary: 'Logout', auth: true },
  { method: 'post', path: '/auth/refresh', tag: 'Authentication', summary: 'Refresh token' },
  { method: 'post', path: '/auth/forgot-password', tag: 'Authentication', summary: 'Forgot password' },
  { method: 'post', path: '/auth/reset-password', tag: 'Authentication', summary: 'Reset password' },
  { method: 'get', path: '/auth/me', tag: 'Authentication', summary: 'Get profile', auth: true },

  // 3) Users
  { method: 'get', path: '/users', tag: 'Users', summary: 'List users', auth: true, role: 'admin' },
  { method: 'post', path: '/users', tag: 'Users', summary: 'Create user', auth: true, role: 'admin' },
  { method: 'get', path: '/users/:id', tag: 'Users', summary: 'Get user by id', auth: true, role: 'admin' },
  { method: 'put', path: '/users/:id', tag: 'Users', summary: 'Update user', auth: true, role: 'admin' },
  { method: 'delete', path: '/users/:id', tag: 'Users', summary: 'Delete user', auth: true, role: 'admin' },

  // 4) Products & Categories
  { method: 'get', path: '/products', tag: 'Products', summary: 'List products' },
  { method: 'post', path: '/products', tag: 'Products', summary: 'Create product', auth: true, role: 'admin' },
  { method: 'get', path: '/products/:id', tag: 'Products', summary: 'Get product by id' },
  { method: 'put', path: '/products/:id', tag: 'Products', summary: 'Update product', auth: true, role: 'admin' },
  { method: 'delete', path: '/products/:id', tag: 'Products', summary: 'Delete product', auth: true, role: 'admin' },
  { method: 'get', path: '/categories', tag: 'Categories', summary: 'List categories' },
  { method: 'post', path: '/categories', tag: 'Categories', summary: 'Create category', auth: true, role: 'admin' },
  { method: 'put', path: '/categories/:id', tag: 'Categories', summary: 'Update category', auth: true, role: 'admin' },
  { method: 'delete', path: '/categories/:id', tag: 'Categories', summary: 'Delete category', auth: true, role: 'admin' },

  // 5) Inventory
  { method: 'get', path: '/inventory', tag: 'Inventory', summary: 'Inventory list', auth: true, role: 'admin' },
  { method: 'get', path: '/inventory/:productId', tag: 'Inventory', summary: 'Inventory by product', auth: true, role: 'admin' },
  { method: 'patch', path: '/inventory/:productId', tag: 'Inventory', summary: 'Update inventory', auth: true, role: 'admin' },
  { method: 'post', path: '/inventory/bulk-update', tag: 'Inventory', summary: 'Bulk update inventory', auth: true, role: 'admin' },

  // 6) Cart & Checkout
  { method: 'get', path: '/cart', tag: 'Cart', summary: 'Get cart', auth: true },
  { method: 'post', path: '/cart/items', tag: 'Cart', summary: 'Add cart item', auth: true },
  { method: 'patch', path: '/cart/items/:itemId', tag: 'Cart', summary: 'Update cart item', auth: true },
  { method: 'delete', path: '/cart/items/:itemId', tag: 'Cart', summary: 'Delete cart item', auth: true },
  { method: 'post', path: '/checkout/validate', tag: 'Checkout', summary: 'Validate checkout', auth: true },
  { method: 'post', path: '/checkout/create-order', tag: 'Checkout', summary: 'Create order from checkout', auth: true },

  // 7) Coupons
  { method: 'get', path: '/coupons', tag: 'Coupons', summary: 'List coupons', auth: true, role: 'admin' },
  { method: 'post', path: '/coupons', tag: 'Coupons', summary: 'Create coupon', auth: true, role: 'admin' },
  { method: 'get', path: '/coupons/:id', tag: 'Coupons', summary: 'Get coupon', auth: true, role: 'admin' },
  { method: 'put', path: '/coupons/:id', tag: 'Coupons', summary: 'Update coupon', auth: true, role: 'admin' },
  { method: 'delete', path: '/coupons/:id', tag: 'Coupons', summary: 'Delete coupon', auth: true, role: 'admin' },
  { method: 'post', path: '/coupons/validate', tag: 'Coupons', summary: 'Validate coupon', auth: true },

  // 8) Orders
  { method: 'get', path: '/orders', tag: 'Orders', summary: 'List orders', auth: true },
  { method: 'post', path: '/orders', tag: 'Orders', summary: 'Create order', auth: true },
  { method: 'get', path: '/orders/:id', tag: 'Orders', summary: 'Get order by id', auth: true },
  { method: 'patch', path: '/orders/:id/status', tag: 'Orders', summary: 'Update order status', auth: true, role: 'admin' },
  { method: 'post', path: '/orders/:id/cancel', tag: 'Orders', summary: 'Cancel order', auth: true },
  { method: 'post', path: '/orders/:id/return', tag: 'Orders', summary: 'Return order', auth: true },

  // 9) Payments
  { method: 'post', path: '/payments/create-intent', tag: 'Payments', summary: 'Create payment intent', auth: true },
  { method: 'post', path: '/payments/verify', tag: 'Payments', summary: 'Verify payment', auth: true },
  { method: 'post', path: '/payments/refund', tag: 'Payments', summary: 'Refund payment', auth: true, role: 'admin' },
  { method: 'post', path: '/payments/webhook', tag: 'Payments', summary: 'Payment webhook' },

  // 10) Delhivery Integration
  { method: 'post', path: '/delhivery/auth/login', tag: 'Delhivery', summary: 'Delhivery login', auth: true, role: 'admin' },
  { method: 'post', path: '/delhivery/auth/logout', tag: 'Delhivery', summary: 'Delhivery logout', auth: true, role: 'admin' },
  { method: 'post', path: '/delhivery/auth/reset-password', tag: 'Delhivery', summary: 'Delhivery reset password', auth: true, role: 'admin' },
  { method: 'post', path: '/delhivery/pincode/check', tag: 'Delhivery', summary: 'Check pincode', auth: true },
  { method: 'post', path: '/delhivery/tat/estimate', tag: 'Delhivery', summary: 'Estimate TAT', auth: true },
  { method: 'post', path: '/delhivery/freight/calculate', tag: 'Delhivery', summary: 'Calculate freight', auth: true },
  { method: 'get', path: '/delhivery/freight/charges/:lrNumber', tag: 'Delhivery', summary: 'Freight charges', auth: true },
  { method: 'post', path: '/delhivery/warehouse/create', tag: 'Delhivery', summary: 'Create warehouse', auth: true, role: 'admin' },
  { method: 'put', path: '/delhivery/warehouse/:id', tag: 'Delhivery', summary: 'Update warehouse', auth: true, role: 'admin' },
  { method: 'post', path: '/delhivery/shipment/create', tag: 'Delhivery', summary: 'Create shipment', auth: true },
  { method: 'put', path: '/delhivery/shipment/:id', tag: 'Delhivery', summary: 'Update shipment', auth: true },
  { method: 'post', path: '/delhivery/shipment/:id/cancel', tag: 'Delhivery', summary: 'Cancel shipment', auth: true },
  { method: 'get', path: '/delhivery/shipment/:id/track', tag: 'Delhivery', summary: 'Track shipment', auth: true },
  { method: 'post', path: '/delhivery/shipment/:id/lm-appointment', tag: 'Delhivery', summary: 'Last-mile appointment', auth: true },
  { method: 'post', path: '/delhivery/pickup/create', tag: 'Delhivery', summary: 'Create pickup', auth: true },
  { method: 'post', path: '/delhivery/pickup/:id/cancel', tag: 'Delhivery', summary: 'Cancel pickup', auth: true },
  { method: 'get', path: '/delhivery/document/:id/label', tag: 'Delhivery', summary: 'Shipment label', auth: true },
  { method: 'get', path: '/delhivery/document/:id/lr-copy', tag: 'Delhivery', summary: 'LR copy', auth: true },
  { method: 'get', path: '/delhivery/document/:id/document', tag: 'Delhivery', summary: 'Shipment document', auth: true },
  { method: 'get', path: '/delhivery/document/:id/pod', tag: 'Delhivery', summary: 'Proof of delivery', auth: true },

  // 11) Analytics & Ads Tracking
  { method: 'post', path: '/analytics/track-attribution', tag: 'Analytics', summary: 'Create attribution event' },
  { method: 'get', path: '/analytics/track-attribution', tag: 'Analytics', summary: 'Get attribution events', auth: true, role: 'admin' },
  { method: 'patch', path: '/analytics/track-attribution', tag: 'Analytics', summary: 'Update attribution event', auth: true, role: 'admin' },
  { method: 'get', path: '/analytics/dashboard', tag: 'Analytics', summary: 'Analytics dashboard', auth: true, role: 'admin' },
  { method: 'get', path: '/analytics/sales-summary', tag: 'Analytics', summary: 'Sales summary', auth: true, role: 'admin' },

  // 12) Notifications
  { method: 'post', path: '/notifications/email/send', tag: 'Notifications', summary: 'Send email', auth: true, role: 'admin' },
  { method: 'post', path: '/notifications/sms/send', tag: 'Notifications', summary: 'Send SMS', auth: true, role: 'admin' },
  { method: 'post', path: '/notifications/whatsapp/send', tag: 'Notifications', summary: 'Send WhatsApp', auth: true, role: 'admin' },
  { method: 'get', path: '/notifications/logs', tag: 'Notifications', summary: 'Notification logs', auth: true, role: 'admin' },

  // 13) Media & Files
  { method: 'post', path: '/media/upload', tag: 'Media', summary: 'Upload media', auth: true, role: 'admin' },
  { method: 'delete', path: '/media/:id', tag: 'Media', summary: 'Delete media', auth: true, role: 'admin' },
  { method: 'get', path: '/media', tag: 'Media', summary: 'List media', auth: true, role: 'admin' },

  // 14) Admin / Operations
  { method: 'get', path: '/admin/dashboard', tag: 'Admin', summary: 'Admin dashboard', auth: true, role: 'admin' },
  { method: 'get', path: '/admin/audit-logs', tag: 'Admin', summary: 'Audit logs', auth: true, role: 'admin' },
  { method: 'post', path: '/admin/jobs/retry-failed', tag: 'Admin', summary: 'Retry failed jobs', auth: true, role: 'admin' }
];

module.exports = apiManifest;
