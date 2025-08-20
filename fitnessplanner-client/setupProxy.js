// src/setupProxy.js
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://localhost:7000', // Your ASP.NET Core backend URL
      changeOrigin: true,
      secure: false
    })
  );
};