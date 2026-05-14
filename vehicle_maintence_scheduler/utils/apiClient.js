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

async function fetchDepots() {
  const response = await axios.get(`${BASE_URL}/depots`, { headers: getHeaders() });
  return response.data;
}

async function fetchVehicles() {
  const response = await axios.get(`${BASE_URL}/vehicles`, { headers: getHeaders() });
  return response.data;
}

module.exports = {
  fetchDepots,
  fetchVehicles
};
