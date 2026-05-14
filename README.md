# Backend Assessment Monorepo

This repository contains the backend assessment solutions following a modular monorepo architecture. 
It consists of three independent backend services designed with production-style Node.js and Express.js standards.

## Services Overview

1. **Logging Middleware (`/logging_middleware`)**
   A dedicated service for centralized application logging.
   
2. **Vehicle Maintenance Scheduler (`/vehicle_maintence_scheduler`)**
   A service that manages vehicle maintenance scheduling logic.
   
3. **Notification App Backend (`/notification_app_be`)**
   A notification delivery service.

## Tech Stack
- **Node.js**
- **Express.js**
- **Axios**
- **Dotenv**
- **Cors**
- **Nodemon** (for local development)

## Setup Instructions

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Installation

1. Clone the repository and navigate into the project directory:
   ```bash
   git clone <repository_url>
   cd 12306903
   ```

2. Install dependencies for all services from the root folder (uses npm workspaces):
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Copy the `.env.example` file to `.env` inside each service folder and update the placeholder values.
   ```bash
   cp logging_middleware/.env.example logging_middleware/.env
   cp vehicle_maintence_scheduler/.env.example vehicle_maintence_scheduler/.env
   cp notification_app_be/.env.example notification_app_be/.env
   ```

### Running the Services

To run a specific service in development mode (with hot-reloading):
```bash
cd <service_name>
npm run dev
```

To start a specific service in production mode:
```bash
cd <service_name>
npm start
```

## Architecture & Code Standards
- **Centralized Error Handling:** Global error catching middleware to ensure consistent API responses.
- **Reusable Logger Utility:** Standardized request and application logging.
- **Modular Design:** Proper separation of concerns with isolated routes, controllers, services, config, and utils.
- **Async/Await Everywhere:** Eliminates callback hell and improves error propagation predictability.
