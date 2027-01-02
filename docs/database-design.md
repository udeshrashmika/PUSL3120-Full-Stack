# EventHub - Database Design

## 1. Project Information

- Project: EventHub
- Module: PUSL3120 - Full-Stack Development
- Author: Udesh
- Responsibility: Architecture and Database Design
- Database: MongoDB
- ODM: Mongoose
- Database Name: eventhub
- Status: Proposed Team Design

## 2. Database Overview

EventHub uses MongoDB as its primary database.

The system contains seven primary collections:

- users
- events
- bookings
- venues
- tickets
- categories
- schedules

Related documents use MongoDB ObjectId references.

All primary collections use creation and update
timestamps.

Additional collections may be introduced for
authentication sessions and password recovery.

## 3. Users Collection

Responsible Member: Member 1

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Primary identifier |
| fullName | String | User's full name |
| email | String | Unique email address |
| passwordHash | String | Hashed password |
| role | String | User role |
| phone | String | Optional contact number |
| city | String | Optional city |
| status | String | Account status |
| savedEventIds | ObjectId Array | Saved event references |
| createdAt | Date | Creation time |
| updatedAt | Date | Last update time |

Roles:

- attendee
- organizer
- admin

Proposed account statuses:

- active
- suspended

The existing User model must be preserved and
extended by the User Management member.

Passwords must never be stored as plain text.

## 4. Events Collection

Responsible Member: Member 2

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Primary identifier |
| organizerId | ObjectId | Reference to User |
| title | String | Event title |
| description | String | Event description |
| categoryId | ObjectId | Reference to Category |
| venueId | ObjectId | Reference to Venue |
| startTime | Date | Event start date and time |
| endTime | Date | Event end date and time |
| capacity | Number | Maximum event attendance |
| imageUrl | String | Optional event image location |
| status | String | Publication status |
| createdAt | Date | Creation time |
| updatedAt | Date | Last update time |

Proposed event statuses:

- draft
- published
- cancelled

The default status is draft.

Event titles must not be empty.

The end time must be later than the start time.

Event capacity must be a positive integer and
must not exceed the selected venue capacity.

The organizer identity must be determined from
the authenticated user.

Starting ticket prices and ticket availability
shall be calculated from active ticket types.

## 5. Bookings Collection

Responsible Member: Member 3

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Primary identifier |
| bookingReference | String | Unique booking reference |
| userId | ObjectId | Reference to User |
| eventId | ObjectId | Reference to Event |
| ticketTypeId | ObjectId | Reference to Ticket |
| quantity | Number | Number of tickets |
| unitPrice | Number | Price per ticket at booking |
| totalAmount | Number | Total booking amount |
| status | String | Booking status |
| createdAt | Date | Creation time |
| updatedAt | Date | Last update time |

Proposed booking statuses:

- confirmed
- cancelled

Ticket quantities must be positive integers.

Ticket prices and booking totals must be
calculated by the backend.

Ticket inventory and booking creation must
remain consistent under concurrent requests.

Cancelled bookings shall be retained for
historical records.

## 6. Venues Collection

Responsible Member: Member 4

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Primary identifier |
| name | String | Venue name |
| location | String | Venue location |
| capacity | Number | Maximum attendance |
| description | String | Optional venue description |
| createdBy | ObjectId | Reference to User |
| createdAt | Date | Creation time |
| updatedAt | Date | Last update time |

Venue capacity must be a positive integer.

Only authorized users may manage venues.

Venue deletion must check existing event references.

## 7. Tickets Collection

Responsible Member: Member 5

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Primary identifier |
| eventId | ObjectId | Reference to Event |
| name | String | Ticket type name |
| description | String | Ticket description |
| price | Number | Ticket price in LKR |
| totalQuantity | Number | Allocated ticket quantity |
| soldQuantity | Number | Sold ticket quantity |
| isActive | Boolean | Ticket availability status |
| createdAt | Date | Creation time |
| updatedAt | Date | Last update time |

Available quantity is calculated as:

totalQuantity - soldQuantity

Ticket prices cannot be negative.

Sold quantity cannot exceed total quantity.

The combined ticket allocation must not exceed
the associated event capacity.

Existing Ticket model fields and inventory
operations shall be preserved.

Currency calculations must use agreed
two-decimal precision to avoid rounding errors.

## 8. Categories Collection

Responsible Member: Member 6

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Primary identifier |
| name | String | Category name |
| normalizedName | String | Unique normalized name |
| description | String | Optional description |
| createdAt | Date | Creation time |
| updatedAt | Date | Last update time |

Category names must be unique regardless
of letter case.

Categories referenced by events must not
be deleted without resolving those references.

## 9. Schedules Collection

Responsible Member: Member 7

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Primary identifier |
| eventId | ObjectId | Reference to Event |
| title | String | Activity title |
| description | String | Activity description |
| startTime | Date | Activity starting time |
| endTime | Date | Activity ending time |
| createdAt | Date | Creation time |
| updatedAt | Date | Last update time |

Schedule end time must be later than start time.

Schedule activities must remain within the
associated event time range.

All date-time values shall be stored in UTC.

## 10. Database Relationships

| Parent | Child | Relationship |
|---|---|---|
| User | Event | One-to-Many |
| User | Booking | One-to-Many |
| User | Venue | One-to-Many |
| Category | Event | One-to-Many |
| Venue | Event | One-to-Many |
| Event | Ticket | One-to-Many |
| Event | Booking | One-to-Many |
| Event | Schedule | One-to-Many |
| Ticket | Booking | One-to-Many |

The Events collection acts as the central
entity linking the main EventHub modules.

## 11. Data Integrity Rules

- All referenced identifiers must be validated.
- Referenced documents must exist before saving.
- Event capacity cannot exceed venue capacity.
- Ticket allocations cannot exceed event capacity.
- Concurrent bookings must not cause overbooking.
- Booking cancellation must update inventory
  consistently.
- Events with existing bookings must not be
  physically deleted.
- Related records must not become orphaned.
- Multi-document booking operations must use
  transactions on a compatible MongoDB deployment.

These rules must be enforced by backend services,
including concurrent update and deletion requests.

## 12. Proposed Database Indexes

Users:
- Unique email

Events:
- organizerId
- categoryId
- venueId
- status and startTime

Bookings:
- Unique bookingReference
- userId and createdAt
- eventId
- ticketTypeId

Tickets:
- eventId

Categories:
- Unique normalizedName

Schedules:
- eventId and startTime

## 13. Database Security

- Database credentials must use environment variables.
- Actual credentials must not be committed to GitHub.
- Password hashes must not appear in API responses.
- Protected operations require authentication.
- Role and resource ownership must be verified.
- Sensitive fields must not be exposed to clients.
- Development and testing databases must be isolated.

## 14. Implementation Strategy

Each member implements and tests their assigned
database model on their existing feature branch.

The team must agree on reference field names,
validation rules, authorization rules and transaction
boundaries before integrating the backend modules.

Existing implemented models must be preserved
wherever possible.

The final system will use a shared MongoDB database.