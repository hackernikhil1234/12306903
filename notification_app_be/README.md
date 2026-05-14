# Campus Notifications Service

This backend service implements priority inbox logic for campus notifications, sorting incoming notifications based on type (Placement > Result > Event) and recency.

## Setup
1. Run `npm install`
2. Copy `.env.example` to `.env` and fill in `API_TOKEN` if required.
3. Run `npm run dev` to start.

## API Endpoints
### Get Priority Inbox
`GET /api/notifications/priority`

Returns the top 10 unread notifications based on priority rules.

## Documentation
See `notification_system_design.md` for complete system design addressing the assessment requirements.
