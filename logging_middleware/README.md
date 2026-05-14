# Logging Middleware Service

This service acts as a centralized logging middleware sink for the backend ecosystem. 

## Structure
- `/routes` - API route definitions
- `/controllers` - Request handlers bridging routes and services
- `/services` - Core business logic for handling log events
- `/middleware` - Express middlewares (error handling, request logging)
- `/utils` - Reusable utilities (e.g. logger configuration)

## Running Locally

1. Create a `.env` file based on `.env.example`.
2. Run `npm install`
3. Start the dev server: `npm run dev`
