# Notification App Backend

This service handles delivering notifications to users.

## Structure
- `/routes` - API endpoint definitions
- `/controllers` - Request handlers bridging routes and logic
- `/services` - Business logic for sending and checking notifications
- `/middleware` - Shared middlewares for error handling and logging
- `/utils` - Utility methods

## Running Locally

1. Create a `.env` file based on `.env.example`.
2. Run `npm install`
3. Start the dev server: `npm run dev`
