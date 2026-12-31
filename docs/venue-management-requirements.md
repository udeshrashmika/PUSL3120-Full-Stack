# EventHub - Venue Management Requirements

## 1. Module Information

| Attribute | Details |
|---|---|
| Project | EventHub |
| Module | Venue Management |
| Module Owner | Hashintha Nawod |
| Course | PUSL3120 Full-Stack Development |
| Additional Responsibility | Security and Access Control |
| Version | 1.0 |
| Status | Draft |

## 2. Introduction

The Venue Management module allows authorized organizers
and administrators to manage event venues.

The module also contributes to secure account management
and role-based access control within EventHub.

## 3. Objectives

- Enable authorized users to manage venue information.
- Maintain accurate venue locations and capacities.
- Support venue selection during event creation.
- Prevent unauthorized access to protected resources.
- Support secure password management.

## 4. System Actors

| Actor | Responsibility |
|---|---|
| Attendee | View venue information and manage account security |
| Organizer | Manage authorized venues |
| Administrator | Manage venue records according to permissions |

## 5. Functional Requirements

### FR-VEN-001 - Create Venue

Allow authorized users to create venue records.

### FR-VEN-002 - View Venues

Display available venue information to authorized users.

### FR-VEN-003 - View Venue Details

Allow users to retrieve permitted venue information.

### FR-VEN-004 - Update Venue

Allow authorized users to update venue details.

### FR-VEN-005 - Delete Venue

Allow eligible venues to be removed without compromising
existing event records.

### FR-VEN-006 - Validate Venue Information

Validate venue names, locations, capacities and required fields.

### FR-VEN-007 - Prevent Unauthorized Access

Restrict venue operations according to user roles
and agreed ownership policies.

## 6. Security Requirements

| ID | Requirement |
|---|---|
| SEC-001 | Enforce authentication for protected operations |
| SEC-002 | Enforce role-based access control |
| SEC-003 | Validate permissions on the server |
| SEC-004 | Support secure password changes |
| SEC-005 | Support password recovery according to agreed scope |
| SEC-006 | Protect sensitive account information |

## 7. Non-Functional Requirements

- Responsive and user-friendly interfaces.
- Server-side input validation.
- Clear validation and error messages.
- Secure handling of user information.
- Modular and maintainable source code.

## 8. Assigned User Interfaces

| Interface | Proposed Route |
|---|---|
| Forgot Password | /forgot-password |
| Password and Security | /account/security |
| Organizer Venues | /organizer/venues |
| Edit Venue | Modal on organizer venues page |
| Admin Venues | /admin/venues |

## 9. Module Dependencies

- User Management and Authentication
- Event Management
- Schedule Management
- Security and Access Control

## 10. Testing Scope

- Venue CRUD testing.
- Input validation testing.
- Authentication and authorization testing.
- Password management testing.
- Responsive UI testing.

## 11. Scope Boundaries

Venue Management is responsible for venue records and
associated authorization rules.

Password management shall integrate with the existing
User Management and Authentication module.

Venue ownership, deletion rules and password recovery
behavior require confirmation with the project team.
