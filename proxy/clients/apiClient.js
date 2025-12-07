const axios = require('axios');
const config = require('../config/config');

class ApiClient {
  constructor() {
    this.baseURL = config.get('api.url');
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 5000
    });
  }

  async get(path) {
    try {
      const response = await this.client.get(path, {
        responseType: 'text' // Указываем, что ожидаем текстовый ответ
      });
      return response.data;
    } catch (error) {
      // Выводим более подробную информацию об ошибке
      const errorMessage = error.response 
        ? `Status: ${error.response.status}, Message: ${error.message}`
        : error.message;
      throw new Error(`API request failed: ${errorMessage}`);
    }
  }
}

module.exports = new ApiClient();

