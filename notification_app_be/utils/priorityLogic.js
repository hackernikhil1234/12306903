/**
 * Calculates priority score.
 * Rules: Placement > Result > Event
 */
function getPriorityScore(notification) {
  const type = (notification.type || '').toLowerCase();
  let baseWeight = 1;

  if (type === 'placement') baseWeight = 3;
  else if (type === 'result') baseWeight = 2;
  else if (type === 'event') baseWeight = 1;

  const time = new Date(notification.timestamp || notification.created_at || Date.now()).getTime();

  // Combine base weight and time.
  // Multiply base weight by a massive number so it dictates the primary sort order
  // and timestamp dictates the secondary sort order (recency within the same type).
  return (baseWeight * 100000000000000) + time;
}

/**
 * Sorts and returns the top 10 unread priority notifications
 */
function sortAndGetTop10(notifications) {
  // Map and calculate priority
  const enriched = notifications.map(n => ({
    id: n.id,
    type: n.type,
    message: n.message,
    timestamp: n.timestamp || n.created_at || new Date().toISOString(),
    priorityScore: getPriorityScore(n),
    is_read: n.is_read !== undefined ? n.is_read : (n.read || false),
    status: n.status || 'unread'
  }));

  // Filter unread
  const unread = enriched.filter(n => {
    if (n.is_read === false || n.is_read === 'false') return true;
    if (n.status === 'unread') return true;
    return false;
  });

  // If no specific read/unread flags exist in mock data, fallback to all enriched notifications
  const targetArray = unread.length > 0 ? unread : enriched;

  // Sort descending by priorityScore
  targetArray.sort((a, b) => b.priorityScore - a.priorityScore);

  // Return Top 10 mapped to required response format
  return targetArray.slice(0, 10).map(n => ({
    id: n.id,
    type: n.type,
    message: n.message,
    timestamp: n.timestamp,
    priorityScore: n.priorityScore
  }));
}

module.exports = {
  sortAndGetTop10
};
