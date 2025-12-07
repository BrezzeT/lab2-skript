const express = require('express');
const router = express.Router();
const proxyService = require('../services/proxyService');

router.get('/', async (req, res) => {
  try {
    const result = await proxyService.proxyRequest('/');
    res.send(result);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

module.exports = router;

