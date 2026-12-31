# EventHub - Venue Management Design

- Module Owner - Hashintha Nawod
- Module - Venue Management
- Additional Responsibility - Security and Access Control
- Status - Draft

## 1. Technology Stack

- React.js and Vite
- Node.js and Express.js
- MongoDB and Mongoose
- Shared authentication and authorization services

## 2. Proposed Venue Data Model

Collection - venues

| Field | Type | Purpose |
|---|---|---|
| _id | ObjectId | Unique venue identifier |
| name | String | Venue name |
| location | String | Venue location |
| capacity | Number | Maximum attendee capacity |
| description | String | Optional venue description |
| createdBy | ObjectId | Reference to User |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Modification timestamp |

Final field names and ownership rules require team agreement.

## 3. Assigned User Interfaces

| Interface | Proposed Route |
|---|---|
| Forgot Password | /forgot-password |
| Password and Security | /account/security |
| Organizer Venues | /organizer/venues |
| Edit Venue | Modal on organizer venues page |
| Admin Venues | /admin/venues |

All interfaces shall follow the shared EventHub UI design.

## 4. Proposed REST API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/venues | Create venue |
| GET | /api/venues | Retrieve permitted venues |
| GET | /api/venues/:id | Retrieve venue details |
| PATCH | /api/venues/:id | Update venue |
| DELETE | /api/venues/:id | Delete eligible venue |
| POST | /api/auth/forgot-password | Request password recovery |
| POST | /api/auth/reset-password | Reset password |
| PATCH | /api/users/me/password | Change password |

Password endpoints shall integrate with the User Management
and Authentication module rather than duplicate its services.

Final API contracts require team agreement.

## 5. Venue Management Workflow

1. An authorized user accesses the venue management interface.
2. The user creates, views or edits venue information.
3. The backend validates input and access permissions.
4. Valid venue information is saved to the database.
5. The interface displays the operation result.

Venue deletion shall verify existing event references.

## 6. Security and Access Control

- Enforce authentication on protected endpoints.
- Validate user roles and resource permissions on the server.
- Prevent unauthorized venue modifications.
- Validate and sanitize submitted information.
- Reuse existing password hashing services.
- Verify the current password before password changes.
- Use expiring, single-use password recovery tokens.
- Apply rate limiting to password recovery requests.
- Avoid revealing whether an account exists.
- Protect credentials and sensitive account information.

## 7. Role Permissions

| Action | Attendee | Organizer | Administrator |
|---|---|---|---|
| View public venue information | Yes | Yes | Yes |
| Create venue | No | Authorized | Authorized |
| Update venue | No | Authorized venues | Authorized |
| Delete venue | No | Eligible authorized venues | Authorized |
| Change own password | Yes | Yes | Yes |

Final permission and ownership policies require team agreement.

## 8. Testing Strategy

- Venue model and validation tests.
- Venue CRUD integration tests.
- Role-based access control tests.
- Resource ownership tests.
- Password change and recovery tests.
- Responsive UI and user acceptance tests.

## 9. Implementation Boundaries

The initial frontend implementation shall use demonstration
data without connecting to backend services.

Actual authentication, authorization, database operations
and password recovery shall be implemented during backend
integration in coordination with the relevant team members.
