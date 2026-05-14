const axios = require('axios');

const BASE_URL = process.env.API_BASE_URL || 'http://4.224.186.213/evaluation-service';
const API_TOKEN = process.env.API_TOKEN || '';

const getHeaders = () => {
  const headers = {};
  if (API_TOKEN) {
    headers['Authorization'] = `Bearer ${API_TOKEN}`;
  }
  return headers;
};

async function fetchNotifications() {
  const response = await axios.get(`${BASE_URL}/notifications`, { headers: getHeaders() });
  return response.data;
}

module.exports = {
  fetchNotifications
};
