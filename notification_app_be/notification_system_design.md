# Campus Notifications System Design

## Stage 1: API Design
### REST API Design
1. **Get Notifications**
   - **Method**: GET
   - **Endpoint**: `/api/notifications`
   - **Query Params**: `?page=1&limit=20&status=unread`

2. **Mark as Read**
   - **Method**: PATCH
   - **Endpoint**: `/api/notifications/:id/read`

3. **Create Notification**
   - **Method**: POST
   - **Endpoint**: `/api/notifications`

4. **Get Unread Count**
   - **Method**: GET
   - **Endpoint**: `/api/notifications/unread-count`

### Request/Response Examples
**POST /api/notifications**
*Request:*
```json
{
  "type": "Placement",
  "message": "Infosys campus drive on Friday.",
  "targetAudience": "CSE-2026"
}
```
*Response (201 Created):*
```json
{
  "id": "notif_123",
  "success": true,
  "message": "Notification created"
}
```

### Headers Structure
```
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json
```

### Notification Actions
Users can interact with notifications by:
- Marking individual items as read.
- Marking all as read.
- Clicking on a notification to redirect to the relevant event page.

### Real-time Mechanism Design
- **WebSockets / Server-Sent Events (SSE)**: For immediate delivery. When the backend creates a notification, it pushes the payload to active WebSocket connections linked to the user's ID.

---

## Stage 2: Database Design
### Suggested DB Choice
**PostgreSQL** (Relational DB) combined with **Redis** for caching.

### Why Chosen
Notifications often require complex filtering, pagination, and relational joins (e.g., fetching user data along with notifications). PostgreSQL handles structured data efficiently and offers JSONB if needed. Redis can store unread counts and recent notifications for extremely fast reads.

### Schema Design
**Table: `notifications`**
- `id` (UUID, PK)
- `type` (VARCHAR: Placement, Result, Event)
- `message` (TEXT)
- `created_at` (TIMESTAMP)

**Table: `user_notifications`**
- `id` (UUID, PK)
- `user_id` (UUID, FK)
- `notification_id` (UUID, FK)
- `is_read` (BOOLEAN, default: false)

### Scaling Issues
As rows in `user_notifications` grow exponentially (N users * M notifications), the table size blows up, leading to slow inserts, slow queries, and massive disk usage.

### SQL/NoSQL Sample Queries
```sql
-- Get unread notifications for a user
SELECT n.* FROM notifications n
JOIN user_notifications un ON n.id = un.notification_id
WHERE un.user_id = 'user123' AND un.is_read = FALSE
ORDER BY n.created_at DESC LIMIT 20;
```

### Performance Considerations
Partitioning the `user_notifications` table by date or `user_id` and archiving older read notifications can maintain fast query speeds over time.

---

## Stage 3: Query Optimization
### Why Unread Notification Query is Slow
Scanning the entire `user_notifications` table to find `is_read = FALSE` requires a full table scan if the table is large and lacks proper indexes, resulting in massive I/O overhead.

### Index Optimization Explanation
By adding a composite index on `(user_id, is_read, created_at)`, the database engine can jump directly to the unread records for a specific user and fetch them pre-sorted by date, bypassing a full scan.

### Why Indexing Every Column is Bad
Indexes consume disk space and slow down write operations (INSERT, UPDATE, DELETE) because every index tree structure must be rebalanced and updated whenever data changes.

### Optimized SQL Query
With an index on `(user_id, is_read, created_at)`:
```sql
SELECT n.id, n.type, n.message, n.created_at
FROM user_notifications un
INNER JOIN notifications n ON un.notification_id = n.id
WHERE un.user_id = 'user123' AND un.is_read = FALSE
ORDER BY n.created_at DESC LIMIT 20;
```

### Query for Placement Notifications from Last 7 Days
```sql
SELECT * FROM notifications
WHERE type = 'Placement' 
  AND created_at >= NOW() - INTERVAL '7 days';
```

---

## Stage 4: High Traffic & Overload
### Solutions for DB Overload
1. **Read Replicas**: Route read-heavy queries to replicas to offload the primary database.
2. **Caching**: Store unread counts and latest notifications in Redis.

### Pagination
Using **Cursor-based pagination** instead of offset pagination to maintain performance on deep pages and prevent duplicate items when new notifications arrive.

### Caching
Redis stores a sorted set of recent notification IDs per user. When a user requests notifications, fetch IDs from Redis and batch query the database.

### WebSockets/SSE Discussion
WebSockets offer bi-directional real-time communication but have high memory overhead for idle connections. SSE is uni-directional (Server to Client) and operates over standard HTTP, making it simpler, cacheable, and more efficient for just pushing notifications.

### Tradeoffs
- *Caching*: Adds complexity (cache invalidation) but significantly reduces DB load.
- *WebSockets*: Real-time but requires sticky sessions or a Pub/Sub broker (like Redis) to scale across multiple Node.js backend instances.

### Performance Optimization Strategies
- Offload older notifications to cold storage (NoSQL/S3).
- Debounce real-time emission to prevent front-end flooding.

---

## Stage 5: Broadcast Architecture
### Why `notify_all` Pseudocode is Inefficient
A simple loop (`for user in users: db.insert(...)`) blocks the main thread, risks HTTP timeouts, fails silently if an error occurs midway, and creates massive DB lock contention.

### Better Scalable Architecture
**Pub/Sub + Message Queue**. The API publishes one "Global Notification" event to a queue (e.g., RabbitMQ, AWS SQS).

### Queue-based Processing Explanation
Background worker microservices consume the queue event and process batch inserts asynchronously. If a worker crashes, the queue re-delivers the message, ensuring zero data loss.

### Async Notification Strategy
The user triggering the notification receives an immediate `202 Accepted` response. Background services handle fan-out database writes and push notifications to Apple/Google servers or WebSockets without blocking the API.

### Batch Processing Discussion
Instead of 10,000 single `INSERT` queries, a worker builds a single bulk `INSERT` query of 1,000 rows at a time, drastically reducing database network round-trips and transaction overhead.

---

## Stage 6: Priority Inbox Implementation Detail
### How Top 10 Can Be Maintained Efficiently
To maintain the Top 10 priority inbox efficiently for continuous incoming notifications without resorting the entire database:
1. **Priority Queue / Max-Heap**: Use a min-heap of size 10 in memory. As new notifications stream in, compare the new priority score with the root (lowest priority in the top 10). If it's higher, replace the root and heapify. This is `O(log k)` where `k=10`.
2. **Redis Sorted Sets (ZSET)**: Store active unread notifications in a Redis Sorted Set using the priority score as the score. `ZREVRANGE` instantly yields the top 10 items in `O(log N)` time.
