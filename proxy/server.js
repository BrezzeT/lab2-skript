const express = require('express');
const config = require('./config/config');
const routes = require('./routes/index');

const app = express();

app.use('/', routes);

const PORT = config.get('proxy.port');

app.listen(PORT, () => {
  console.log(`Proxy server is running on port ${PORT}`);
  console.log(`Proxying requests to: ${config.get('api.url')}`);
});

module.exports = app;

