# Vehicle Maintenance Scheduler Service

This backend service fetches depot and vehicle maintenance data from an external API, then uses the 0/1 Knapsack optimization algorithm to determine the best combination of maintenance tasks that maximizes total impact without exceeding each depot's available mechanic hours.

## Setup
1. Run `npm install`
2. Copy `.env.example` to `.env` and provide your `API_TOKEN` if required.
3. Run `npm run dev` to start the development server.

## API Endpoints

### Generate Schedule
`GET /api/schedule`

Returns the optimal maintenance schedule for all depots, adhering to the knapsack constraint.
