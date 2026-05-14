# Logging Middleware Service

This service provides a reusable logging utility and demonstrates an Express.js backend structure with middleware, routes, controllers, and services.

## Features
- Modular Express.js architecture
- Reusable logger utility supporting remote API logging
- Request logging middleware
- Global error handling middleware
- Stack, level, and package validation for logs

## Setup
1. Run `npm install`
2. Copy `.env.example` to `.env` (ensure `LOG_API_URL` is set)
3. Run `npm run dev` to start the server

## Usage
- The application will automatically log incoming requests and any errors.
- Trigger a sample log flow via:
  `GET http://localhost:3000/api/sample?id=123`
- Force an error to see the error handler logging:
  `GET http://localhost:3000/api/sample` (omitting `id`)
