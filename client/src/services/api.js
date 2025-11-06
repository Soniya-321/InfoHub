import axios from 'axios';

const API_BASE_URL = 'https://infohub-api-njfv.onrender.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

/**
 * Fetches weather data for a given city.
 * @param {string} city - The name of the city.
 * @returns {Promise<Object>} The weather data.
 */
export const getWeather = (city) => {
  return apiClient.get('/api/weather', { params: { city } });
};

/**
 * Fetches currency conversion data for a given amount.
 * @param {number} amount - The amount in INR to convert.
 * @returns {Promise<Object>} The conversion data.
 */
export const getCurrencyConversion = (amount) => {
  return apiClient.get('/api/currency', { params: { amount } });
};

/**
 * Fetches a random quote data.
 * @returns {Promise<Object>} The quote data.
 */

export const getQuote = () => {
  return apiClient.get('/api/quote');
}