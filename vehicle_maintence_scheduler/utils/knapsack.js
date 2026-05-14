/**
 * Solves the 0/1 Knapsack problem for vehicle maintenance tasks.
 * 
 * @param {Array} tasks - Array of task objects { id, duration, impact, ... }
 * @param {number} maxHours - The maximum mechanic hours available
 * @returns {Object} - { selectedTasks, totalDuration, totalImpact }
 */
function optimizeTasks(tasks, maxHours) {
  if (!tasks || !tasks.length || maxHours <= 0) {
    return { selectedTasks: [], totalDuration: 0, totalImpact: 0 };
  }

  const n = tasks.length;
  // Initialize DP table: dp[i][w] stores max impact using first i tasks and w hours
  const dp = Array(n + 1).fill(null).map(() => Array(maxHours + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const task = tasks[i - 1];
    // Coerce duration and impact to numbers, default to 0
    const duration = parseInt(task.duration) || 0;
    const impact = parseInt(task.impact) || 0;

    for (let w = 0; w <= maxHours; w++) {
      if (duration <= w && duration > 0) {
        dp[i][w] = Math.max(
          dp[i - 1][w],
          dp[i - 1][w - duration] + impact
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  // Backtrack to find the selected tasks
  const selectedTasks = [];
  let w = maxHours;
  let totalDuration = 0;
  let totalImpact = dp[n][maxHours];

  for (let i = n; i > 0 && totalImpact > 0; i--) {
    // If the value didn't come from the row above, we included this item
    if (dp[i][w] !== dp[i - 1][w]) {
      const task = tasks[i - 1];
      selectedTasks.push(task);
      const duration = parseInt(task.duration) || 0;
      const impact = parseInt(task.impact) || 0;
      
      totalImpact -= impact;
      totalDuration += duration;
      w -= duration;
    }
  }

  return {
    selectedTasks: selectedTasks.reverse(), // reverse to maintain order
    totalDuration,
    totalImpact: dp[n][maxHours]
  };
}

module.exports = {
  optimizeTasks
};
