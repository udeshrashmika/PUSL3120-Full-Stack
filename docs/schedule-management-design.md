# EventHub - Schedule Management Design

Author: Kalana

## 1. Schedule Data Model

Collection name: schedules

| Field | Data Type | Description |
|-------|-----------|-------------|
| _id | ObjectId | Unique schedule identifier |
| eventId | ObjectId | Reference to the associated event |
| title | String | Required activity title |
| description | String | Optional activity description |
| startTime | Date | Required activity starting time |
| endTime | Date | Required activity ending time |
| createdAt | Date | Record creation timestamp |
| updatedAt | Date | Last modification timestamp |

Date and time values will be stored in UTC and displayed in the appropriate local time zone.

A compound index on eventId and startTime is proposed to support efficient chronological schedule retrieval.

## 2. Database Relationships

The Event and Schedule entities use a one-to-many relationship.

- One event can contain multiple schedule items.
- Each schedule item belongs to one event.
- The eventId field references the corresponding Event document.
- The backend must verify that the referenced event exists.
- Organizer ownership must be verified through the related event.
- Event deletion and associated schedule cleanup must follow the agreed group policy.

The final reference fields must be coordinated with the Event Management module.

## 3. API Endpoints

The following REST API endpoints are proposed for schedule management.

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/events/:eventId/schedules | Create a schedule item |
| GET | /api/events/:eventId/schedules | Retrieve event schedules |
| GET | /api/events/:eventId/schedules/:scheduleId | Retrieve one schedule item |
| PATCH | /api/events/:eventId/schedules/:scheduleId | Update a schedule item |
| DELETE | /api/events/:eventId/schedules/:scheduleId | Delete a schedule item |

Create and update requests may include title, description, startTime and endTime.

The event association is determined from the eventId route parameter.

Schedule list responses should be ordered by startTime.

## 4. Authorization Rules

### Public Users and Attendees

- Can view schedules associated with published events.
- Cannot create, update or delete schedule items.

### Organizers

- Can manage schedule items belonging to their own events.
- Can view schedules for their own unpublished events.
- Cannot modify schedules associated with other organizers' events.

### Administrators

- Can access schedule management features according to the agreed administrator permissions.

### Backend Restrictions

- Protected operations must verify the authenticated user.
- Event ownership must be checked before schedule modifications.
- The requested schedule must belong to the event specified in the route.
- Unexpected request fields must not be used to modify ownership or permissions.

## 5. Data Validation

- The eventId must be a valid MongoDB ObjectId.
- The referenced event must exist.
- The title must not be empty.
- Leading and trailing spaces in text fields should be removed.
- The description is optional.
- Start and end times must be valid ISO 8601 date-time values with time zone information.
- The end time must be later than the start time.
- Partial updates must preserve a valid start and end time combination.
- Schedule timings must comply with the agreed event timing rules.
- Validation must be performed on both the frontend and backend.
- Only permitted fields should be accepted in create and update requests.

## 6. Error Handling

| Status Code | Description |
|-------------|-------------|
| 200 OK | Successful schedule retrieval or update |
| 201 Created | Schedule item created successfully |
| 204 No Content | Schedule item deleted successfully |
| 400 Bad Request | Invalid or missing input |
| 401 Unauthorized | Authentication required or invalid |
| 403 Forbidden | Insufficient permission |
| 404 Not Found | Event or schedule not found or unavailable |
| 500 Internal Server Error | Unexpected server failure |

Error responses should be clear and consistent with the shared backend API format.

Internal database details, credentials and sensitive error information must not be exposed to clients.

## 7. Testing Plan

### Unit Testing

- Test required schedule fields.
- Test valid and invalid date-time values.
- Test invalid start and end time combinations.
- Test permitted update fields.

### Integration Testing

- Test schedule creation, retrieval, modification and deletion.
- Test requests involving nonexistent events.
- Test chronological schedule retrieval.
- Test authentication and event ownership restrictions.
- Test attempts to access schedules through incorrect event identifiers.

### System Testing and UAT

- Verify schedule management through the React interface.
- Verify frontend and backend communication.
- Check desktop and mobile layouts.
- Collect user feedback and resolve identified issues.

Test results will be recorded after implementation and execution.

## 8. Docker Architecture

The proposed architecture consists of three containerized services.

- Frontend: Builds and serves the React application.
- Backend: Runs the Node.js and Express REST API.
- Database: Runs MongoDB with persistent storage.

Docker Compose will coordinate service startup, networking and configuration.

The frontend will communicate with the backend through the agreed API routing configuration. The backend will connect to MongoDB using the internal container network.

Database credentials and application secrets must be provided through environment configuration.

Database ports should not be publicly exposed in the deployed environment. Services should include appropriate health and readiness checks.

## 9. Deployment Strategy

1. Prepare frontend and backend Dockerfiles.
2. Configure Docker Compose and persistent database storage.
3. Prepare environment variable templates and container ignore files.
4. Build the application images.
5. Start and verify the containerized services.
6. Run integration tests against the containerized application.
7. Coordinate automated build and deployment workflows with the CI/CD module.
8. Verify functionality in the agreed deployment environment.
9. Document setup, startup, shutdown and recovery procedures.

The final hosting environment will be selected in consultation with the group.
