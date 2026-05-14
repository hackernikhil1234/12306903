const apiClient = require('../utils/apiClient');
const { sortAndGetTop10 } = require('../utils/priorityLogic');

async function getPriorityInbox() {
  const rawData = await apiClient.fetchNotifications();
  
  // Normalize the API response
  const notifications = Array.isArray(rawData) ? rawData 
                      : (rawData.data || rawData.notifications || Object.values(rawData)[0] || []);
                      
  const top10 = sortAndGetTop10(notifications);
  
  return top10;
}

module.exports = {
  getPriorityInbox
};
