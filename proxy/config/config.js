const convict = require('convict');

const config = convict({
  api: {
    url: {
      doc: 'API server URL',
      format: String,
      default: 'http://localhost:3000',
      env: 'API_URL'
    }
  },
  proxy: {
    port: {
      doc: 'Proxy server port',
      format: 'port',
      default: 3001,
      env: 'PROXY_PORT'
    }
  }
});

// Загружаем переменные из .env файла
require('dotenv').config();
config.validate({ allowed: 'strict' });

module.exports = config;

