
# EventHub - Event Management Requirements

## 1. Module Information

- Module: PUSL3120 - Full-Stack Development
- Project: EventHub
- Author: Udesh
- Responsibility: Member 2
- Main Module: Event Management
- Additional Responsibility: Architecture and UML

## 2. Overview

The Event Management module allows organizers to create,
view, update and manage events. Attendees can discover
published events and view event details before making
a booking.

The module integrates with user, category, venue, ticket,
booking and schedule management components.

## 3. Target Users

### Attendees

- Browse published events.
- Search and filter available events.
- View event information, schedules and ticket details.

### Organizers

- Create new events.
- View their own events.
- Update event information.
- Publish eligible events.
- Delete or cancel events according to business rules.

### Administrators

- Access event information through authorized interfaces.
- Monitor and manage events according to platform rules.

## 4. Functional Requirements

| ID | Requirement |
|---|---|
| FR-E01 | Organizers shall be able to create events. |
| FR-E02 | Attendees shall be able to browse published events. |
| FR-E03 | Users shall be able to view permitted event details. |
| FR-E04 | Organizers shall be able to view their own events. |
| FR-E05 | Organizers shall be able to update their own events. |
| FR-E06 | Authorized users shall be able to delete eligible events. |
| FR-E07 | Attendees shall be able to search events using keywords. |
| FR-E08 | Attendees shall be able to filter events by category and location. |
| FR-E09 | Organizers shall be able to manage event publication status. |
| FR-E10 | The system shall validate event information before saving. |
| FR-E11 | Events shall reference valid categories and venues. |
| FR-E12 | Event details shall display available ticket and schedule information. |

## 5. Non-Functional Requirements

- Usability: The interface should be easy to navigate.
- Performance: Event queries should be efficient.
- Security: Protected operations must require authentication
  and authorization.
- Reliability: Invalid operations must not corrupt event data.
- Responsiveness: Interfaces should support desktop and
  mobile screen sizes.
- Maintainability: Code should follow the shared modular
  project architecture.
- Data Integrity: Relationships between events and other
  entities must remain consistent.

## 6. Assigned User Interfaces

| UI Reference | Screen | Purpose |
|---|---|---|
| Page 01 | Discover Events | Browse and filter published events |
| Page 02 | Event Details | Display event information |
| Page 14 | My Events | Manage organizer-owned events |
| Page 15 | Create Event | Create a new event |
| Page 16 | Edit Event | Update or remove eligible events |

## 7. CRUD Operations

| Operation | Description | Authorized Users |
|---|---|---|
| Create | Create an event | Organizer |
| Read | Browse published events | All users |
| Read | View owned events | Organizer |
| Update | Modify an existing event | Owner or authorized admin |
| Delete | Remove an eligible event | Owner or authorized admin |

## 8. Proposed API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/events | List published events |
| GET | /api/events?mine=true | List organizer-owned events |
| GET | /api/events/:id | Retrieve event details |
| POST | /api/events | Create an event |
| PATCH | /api/events/:id | Update an event |
| DELETE | /api/events/:id | Delete an eligible event |

API contracts must be coordinated with the other
module owners before implementation.

## 9. Business Rules

- Event titles must not be empty.
- Event start and end dates must be valid.
- Event end dates must be later than start dates.
- Events must reference valid categories and venues.
- Only published events shall appear in public listings.
- Organizers must not modify events owned by other users.
- Events with active bookings must not be physically deleted.
- Event cancellation must follow agreed booking rules.
- Server-side validation must be applied to all event inputs.

## 10. Module Dependencies

- User Management: Authentication and organizer identity.
- Category Management: Event classification.
- Venue Management: Event location and venue capacity.
- Ticket Management: Ticket types, prices and availability.
- Booking Management: Booking relationships and restrictions.
- Schedule Management: Event activities and schedules.

## 11. Architecture and UML Deliverables

- System architecture diagram.
- Use case diagram.
- Class diagram.
- Entity relationship diagram.
- Sequence diagrams for key event operations.
- API contract documentation.

## 12. Acceptance Criteria

- Organizers can create events using valid information.
- Published events appear in the public event listing.
- Attendees can search and filter events.
- Organizers can view and update their own events.
- Unauthorized operations are rejected.
- Invalid event information produces validation errors.
- Event details integrate with related module data.
- Deletion restrictions protect existing bookings.
- Assigned frontend screens follow the EventHub design.
- Event Management functionality passes relevant tests.
