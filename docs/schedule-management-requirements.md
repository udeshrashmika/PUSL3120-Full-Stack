# EventHub - Schedule Management Requirements

Author: Kalana
Module: Schedule Management
Additional Responsibility: Docker and Deployment

## 1. Module Overview

The Schedule Management module helps event organizers plan and manage event activities. Organizers can create, view, update and remove schedule items, while attendees can view published schedules and plan their participation.

## 2. Target Users

- Attendees: View event schedules and activity timings.
- Organizers: Create and manage schedules for their own events.
- Administrators: Monitor schedules according to their access permissions.

## 3. Functional Requirements

- Organizers can add schedule items to their own events.
- Users can view published event schedules.
- Organizers can update existing schedule items.
- Organizers can delete schedule items from their own events.
- Each schedule item must include a title, start time and end time.
- The system must reject invalid date and time values.
- The system must prevent end times that are earlier than or equal to start times.
- Schedule items should be displayed in chronological order.

## 4. Non-Functional Requirements

- Usability: Schedule information should be easy to view and manage.
- Responsiveness: The interface should support desktop and mobile browsers.
- Security: Schedule modification must be restricted to authorized users.
- Reliability: Invalid requests should return clear error messages.
- Maintainability: Schedule components and backend services should be organized clearly.
- Portability: The application should support container-based deployment.

## 5. CRUD Operations

- Create: Add a new schedule item to an existing event.
- Read: Retrieve schedule details for a selected event.
- Update: Modify the title, description or timing of an existing schedule item.
- Delete: Remove a schedule item with appropriate authorization.

## 6. Security and Access Control

- Authentication must be required for schedule modification.
- Organizers must only manage schedules belonging to their own events.
- Attendees must not have permission to modify schedules.
- Public users must only access schedules of published events.
- Administrator permissions must follow the platform access control policy.
- Authorization must be verified on the backend.
- All submitted schedule data must be validated before database operations.
- Sensitive configuration values must be stored in environment variables.

## 7. Module Dependencies

- Event Management: Provides event identifiers, ownership information and publication status.
- User Management: Provides authentication and user identity.
- Security and Access Control: Defines role-based authorization rules.
- Venue Management: Provides venue information when required.
- Testing and UAT: Supports module verification and system testing.
- CI/CD: Coordinates automated builds, tests and deployment workflows.

## 8. Acceptance Criteria

- An authorized organizer can create a schedule item for an existing event.
- Schedule items can be retrieved and displayed in chronological order.
- An authorized organizer can update and delete schedule items.
- Missing required fields are rejected.
- Invalid start and end times are rejected.
- Unauthenticated users cannot modify schedules.
- Organizers cannot modify schedules belonging to other organizers.
- Published schedules are accessible to permitted users.
- Schedule interfaces are usable on desktop and mobile browsers.
- Automated tests verify the main CRUD operations and access restrictions.

## 9. Docker and Deployment Requirements

- Provide Docker configurations for the frontend and backend services.
- Configure MongoDB for container-based development.
- Use Docker Compose to coordinate the application services.
- Use environment variables for application configuration and credentials.
- Use persistent storage for MongoDB data.
- Exclude unnecessary files and sensitive configuration from container builds.
- Verify service connectivity and application startup.
- Document container build, startup and shutdown procedures.
- Coordinate deployment requirements with the CI/CD module.
- Confirm the final deployment environment with the group.
