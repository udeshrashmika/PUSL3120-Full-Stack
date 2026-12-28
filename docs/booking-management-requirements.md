# EventHub - Booking Management Requirements

## 1. Module Information

| Attribute | Details |
|---|---|
| Project | EventHub |
| Module | Booking Management |
| Module Owner | Irosh Cristeen |
| Course | PUSL3120 Full-Stack Development |
| Additional Responsibility | WebSockets |
| Version | 1.0 |
| Status | Draft |

## 2. Introduction

The Booking Management module allows attendees to reserve event tickets and manage their bookings.
It supports organizers and administrators in managing booking records.
WebSockets provide real-time updates when booking information and ticket availability change.

## 3. Objectives

- Enable attendees to book available event tickets.
- Allow users to view and manage their bookings.
- Maintain accurate booking records and ticket availability.
- Prevent unauthorized access and overbooking.
- Provide real-time updates through WebSockets.

## 4. System Actors

| Actor | Responsibility |
|---|---|
| Attendee | Create, view and cancel their own eligible bookings |
| Organizer | View and manage bookings for events they own |
| Administrator | Manage bookings according to assigned permissions |

## 5. Functional Requirements

### FR-BKG-001 - Create Booking
The system shall allow authenticated attendees to book available tickets for an event.

### FR-BKG-002 - View Personal Bookings
The system shall allow attendees to retrieve and view their own bookings.

### FR-BKG-003 - View Booking Details
The system shall display booking details and confirmation information to authorized users.

### FR-BKG-004 - Update Booking
The system shall allow authorized users to update permitted booking information according to agreed business rules.

### FR-BKG-005 - Cancel Booking
The system shall allow eligible bookings to be cancelled while maintaining consistent ticket availability.

### FR-BKG-006 - Organizer Booking Management
Organizers shall be able to view and manage bookings associated with events they own.

### FR-BKG-007 - Administrator Booking Management
Administrators shall be able to manage booking records according to their assigned permissions.

### FR-BKG-008 - Prevent Overbooking
The system shall prevent booking quantities from exceeding available ticket capacity, including concurrent requests.

### FR-BKG-009 - Calculate Booking Total
The system shall calculate booking totals on the server using trusted ticket prices and validated quantities.

### FR-BKG-010 - Enforce Access Control
The system shall prevent unauthorized access to booking records and booking operations.

Cancellation rules, permitted status changes and inventory updates are subject to team agreement.

## 6. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-BKG-001 | Validate booking input on the server |
| NFR-BKG-002 | Enforce authentication and role-based access |
| NFR-BKG-003 | Maintain consistent booking and inventory records |
| NFR-BKG-004 | Provide responsive and user-friendly interfaces |
| NFR-BKG-005 | Display clear validation and error messages |
| NFR-BKG-006 | Maintain modular and testable source code |
| NFR-BKG-007 | Protect sensitive user and booking information |

## 7. WebSocket Requirements

| ID | Requirement |
|---|---|
| WS-BKG-001 | Notify relevant clients when ticket availability changes |
| WS-BKG-002 | Provide real-time updates for authorized booking information |
| WS-BKG-003 | Notify authorized organizers about new or updated bookings |
| WS-BKG-004 | Handle client connections and disconnections |
| WS-BKG-005 | Prevent unauthorized access to private booking events |
| WS-BKG-006 | Emit booking updates after successful database operations |

## 8. Module Dependencies

| Module | Dependency |
|---|---|
| User Management | User identity and authentication |
| Event Management | Event information and organizer ownership |
| Ticket Management | Ticket types, pricing and availability |
| Security and Access Control | Authorization and access permissions |
| CI/CD | Automated build and testing workflows |
| Docker and Deployment | Application deployment |

## 9. Testing Scope

- Unit testing
- REST API integration testing
- Booking validation testing
- Authentication and authorization testing
- Concurrent booking and inventory consistency testing
- WebSocket communication testing
- User interface and acceptance testing

## 10. Scope Boundaries

The Booking Management module is responsible for the booking lifecycle and authorized real-time booking updates.

The assigned user interfaces are:

- Ticket Booking
- Booking Confirmation
- My Bookings
- Organizer Booking Management
- Administrator Booking Management

Event creation, ticket type management and authentication are handled by their respective modules.

The module uses a demonstration checkout without collecting real payment information.

Shared database models, services and API contracts shall be coordinated with the project team.

Event creation, ticket type management and authentication are handled by their respective modules.
