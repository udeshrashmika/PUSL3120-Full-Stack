# EventHub – Ticket Management Requirements

## 1. Module Information

| Attribute | Details |
|-----------|---------|
| Project | EventHub – Event Management System |
| Module | Ticket Management |
| Module Owner | Deshini |
| Course | PUSL3120 – Full-Stack Development |
| Version | 1.0 |
| Status | Draft |

## 2. Introduction

The Ticket Management module provides functionality for
organizers to create, maintain and manage ticket types
associated with events.

The module supports ticket pricing, capacity management,
availability tracking and integration with the Booking
Management module.

It also contributes to reporting and testing activities
within the EventHub platform.

## 3. Objectives

- Enable organizers to manage ticket types for their events.
- Maintain accurate ticket prices and quantities.
- Prevent ticket sales from exceeding available capacity.
- Provide ticket availability information to the booking module.
- Support authorized access to ticket information.
- Provide accurate data for reporting and analytics.

## 4. System Actors

| Actor | Responsibility |
|-------|----------------|
| Attendee | View available ticket types and permitted ticket information |
| Organizer | Create and manage ticket types for owned events |
| Administrator | Access authorized platform-level reports |

## 5. Functional Requirements

### FR-TKT-001 – Create Ticket Type

The system shall allow an authenticated organizer to create
a ticket type for an event they own.

A ticket type shall include:

- Event reference
- Ticket name
- Ticket price
- Total quantity
- Optional description

### FR-TKT-002 – View Ticket Types

The system shall display ticket types associated with a
selected event according to the user's access permissions.

### FR-TKT-003 – View Ticket Details

The system shall allow authorized users to retrieve the
details of an individual ticket type.

### FR-TKT-004 – Update Ticket Type

The system shall allow an authorized organizer to update
eligible ticket information for their own events.

The system shall validate all changes before saving them.

### FR-TKT-005 – Delete Ticket Type

The system shall allow an authorized organizer to remove
an eligible ticket type.

Ticket types associated with existing bookings shall be
protected from deletion where removal would compromise
booking records.

### FR-TKT-006 – Track Ticket Availability

The system shall maintain accurate ticket availability
based on the total capacity and allocated ticket quantities.

### FR-TKT-007 – Prevent Overbooking

The system shall prevent ticket reservations from exceeding
the available ticket quantity, including concurrent booking
requests.

### FR-TKT-008 – Validate Ticket Information

The system shall reject invalid ticket names, negative
prices, invalid quantities and missing required fields.

### FR-TKT-009 – Enforce Access Control

The system shall prevent unauthorized users from creating,
modifying or deleting ticket types.

Organizers shall only manage ticket types belonging to
their authorized events.

## 6. Proposed Extended Requirements

The following requirements are subject to confirmation
with the project team.

### FR-TKT-010 – Digital Ticket

The system shall allow an authorized attendee to access
a digital ticket associated with an eligible booking.

### FR-TKT-011 – Organizer Reports

The system shall provide organizers with ticket and booking
statistics for their own events using actual system data.

### FR-TKT-012 – Administrator Reports

The system shall provide authorized administrators with
platform-level ticket and booking statistics.

## 7. Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-TKT-001 | Validate ticket input on the server |
| NFR-TKT-002 | Enforce role and ownership permissions |
| NFR-TKT-003 | Maintain consistent ticket inventory during concurrent requests |
| NFR-TKT-004 | Provide clear validation and error messages |
| NFR-TKT-005 | Support responsive user interfaces |
| NFR-TKT-006 | Maintain modular and testable source code |

## 8. Module Dependencies

| Module | Dependency |
|--------|------------|
| User Management | Authentication and user identity |
| Event Management | Event records and organizer ownership |
| Booking Management | Reservations, cancellations and booking records |
| Security and Access Control | Authorization policies |

## 9. Testing Scope

The Ticket Management module shall be verified through:

- Unit testing
- API integration testing
- Input validation testing
- Access control testing
- Inventory consistency testing
- Concurrent booking testing
- User acceptance testing

## 10. Scope Boundaries

The Ticket Management module is responsible for ticket
type management and inventory rules.

Event creation, authentication and booking lifecycle
management are handled by their respective modules.

Shared services and database models shall be reused
to avoid duplication.