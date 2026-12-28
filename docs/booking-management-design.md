# EventHub - Booking Management Design

- Module Owner - Irosh Cristeen
- Module - Booking Management and WebSockets
- Status - Draft

## 1. Technology Stack

- React.js and Vite
- Node.js and Express.js
- MongoDB and Mongoose
- Socket.IO / WebSockets

## 2. Proposed Booking Data Model

Collection - bookings

| Field | Type | Purpose |
|---|---|---|
| _id | ObjectId | Unique booking identifier |
| userId | ObjectId | Reference to User |
| eventId | ObjectId | Reference to Event |
| ticketTypeId | ObjectId | Reference to Ticket |
| quantity | Number | Positive integer ticket quantity |
| totalAmount | Number | Server-calculated booking total |
| status | String | Booking lifecycle status |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Modification timestamp |

Field names, status values and monetary representation require team agreement.

## 3. Assigned User Interfaces

| Page | Proposed Route |
|---|---|
| Ticket Booking | /booking |
| Booking Confirmation | Confirmation modal on /booking |
| My Bookings | /my-bookings |
| Organizer Bookings | /organizer/bookings |
| Admin Bookings | /admin/bookings |

The interfaces shall follow the shared EventHub UI Design reference.

## 4. Proposed REST API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/bookings | Create a booking |
| GET | /api/bookings/me | Retrieve personal bookings |
| GET | /api/bookings/:id | Retrieve booking details |
| PATCH | /api/bookings/:id | Update permitted booking information |
| DELETE | /api/bookings/:id | Cancel an eligible booking |
| GET | /api/events/:eventId/bookings | Retrieve authorized event bookings |
| GET | /api/bookings | Retrieve administrator booking records |

All endpoints require appropriate authentication and authorization.

Final endpoint names and cancellation behavior require team agreement.


## 5. Booking Workflow

1. The attendee selects an event and ticket type.
2. The attendee provides the required booking information.
3. The backend validates identity, quantity and ticket availability.
4. The server calculates the booking total.
5. Booking and inventory changes are saved consistently.
6. The system returns booking confirmation.
7. Authorized clients receive real-time updates.

## 6. Proposed WebSocket Events

| Event | Purpose |
|---|---|
| ticket:availability-updated | Notify relevant clients of ticket availability changes |
| booking:created | Notify authorized recipients of a new booking |
| booking:updated | Notify authorized recipients of booking changes |
| booking:cancelled | Notify authorized recipients of cancellations |

Event names and payloads require team agreement.
Events shall be emitted after successful database operations.
Private booking events require authenticated and authorized subscriptions.

## 7. Security and Data Integrity

- Validate booking data on the server.
- Enforce authentication and ownership permissions.
- Calculate totals using trusted ticket prices.
- Prevent overbooking during concurrent requests.
- Maintain consistent inventory and booking records.
- Protect private user and booking information.

## 8. Testing Strategy

- Booking validation and CRUD tests.
- Access control and ownership tests.
- Inventory consistency and concurrent booking tests.
- WebSocket connection and event delivery tests.
- Responsive UI and user acceptance tests.

