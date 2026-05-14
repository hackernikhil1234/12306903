const apiClient = require('../utils/apiClient');
const { optimizeTasks } = require('../utils/knapsack');

/**
 * Generates the optimal maintenance schedule for all depots.
 */
async function generateSchedule() {
  const depotsResponse = await apiClient.fetchDepots();
  const vehiclesResponse = await apiClient.fetchVehicles();

  // Normalize data in case the API wraps it in an object
  const depots = Array.isArray(depotsResponse) ? depotsResponse 
               : (depotsResponse.data || depotsResponse.depots || Object.values(depotsResponse)[0] || []);
               
  const vehicles = Array.isArray(vehiclesResponse) ? vehiclesResponse 
                 : (vehiclesResponse.data || vehiclesResponse.vehicles || Object.values(vehiclesResponse)[0] || []);

  const schedule = [];

  for (const depot of depots) {
    const depotId = depot.id || depot.depotId;
    const mechanicHours = depot.mechanicHours || depot.availableHours || depot.hours || 0;

    // Filter tasks belonging to this depot.
    // Safe fallback: check if vehicles have depotId. If they do, filter. If they don't, process all.
    let depotTasks = vehicles;
    const hasDepotIds = vehicles.some(v => v.depotId || v.depot);
    
    if (hasDepotIds && depotId) {
      depotTasks = vehicles.filter(v => v.depotId === depotId || v.depot === depotId);
    }

    const { selectedTasks, totalDuration, totalImpact } = optimizeTasks(depotTasks, mechanicHours);

    schedule.push({
      depotId: depotId || 'unknown',
      mechanicHours,
      selectedTasks,
      totalDuration,
      totalImpact
    });
  }

  return schedule;
}

module.exports = {
  generateSchedule
};
