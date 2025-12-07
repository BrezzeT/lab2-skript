const apiClient = require('../clients/apiClient');

class ProxyService {
  async proxyRequest(path) {
    try {
      const data = await apiClient.get(path);
      return data;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new ProxyService();

