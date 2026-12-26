# EventHub - Category Management Requirements

Author: Isuruni Karunathilaka
Module: Category Management
Additional Responsibility: CI/CD

## 1. Module Overview

The Category Management module organizes events into categories to make event discovery and management easier. Administrators can create, view, update and remove eligible categories. Organizers can select appropriate categories when managing events, while attendees can browse events by category.

The module also contributes administrative interfaces and automated CI/CD workflows to support the shared EventHub application.

## 2. Target Users

- Attendees: Browse and filter events using available categories.
- Organizers: Select suitable categories for their events.
- Administrators: Create, view, update and manage event categories.

## 3. Functional Requirements

- Administrators can create new event categories.
- Users can view available categories.
- Administrators can update existing category information.
- Administrators can delete eligible categories.
- The system must reject empty and duplicate category names.
- Categories associated with existing events must follow the agreed deletion policy.
- Organizers can select available categories when creating or updating events.
- The admin overview should display authorized platform summaries.
- Admin event management should reuse the shared Event Management API.
- Saved events functionality should be implemented if confirmed within the group scope.

## 4. Non-Functional Requirements

- Usability: Category management should be simple and easy to navigate.
- Responsiveness: Interfaces should support desktop and mobile browsers.
- Security: Category modifications must be restricted to authorized administrators.
- Reliability: Invalid requests should return clear error messages.
- Data Integrity: Category references and unique category names must remain consistent.
- Maintainability: Components and backend services should be organized clearly.
- Automation: Project builds and automated tests should support repeatable CI/CD workflows.

## 5. CRUD Operations

- Create: Add a new event category with valid information.
- Read: Retrieve the available categories or details of a selected category.
- Update: Modify the name or description of an existing category.
- Delete: Remove an eligible category according to the agreed event reference policy.

## 6. Security and Access Control

- Authentication must be required for category modification.
- Only authorized administrators can create, update or delete categories.
- Attendees and organizers can view available categories.
- All category inputs must be validated on the backend.
- Unauthorized requests must be rejected.
- Category identifiers must be validated before database operations.
- The module must reuse the shared authentication and authorization services.
- Sensitive environment variables and deployment credentials must not be committed to GitHub.

## 7. Module Dependencies

- User Management: Provides authentication and administrator identity.
- Event Management: Provides event references and category-based filtering.
- Security and Access Control: Provides role-based authorization.
- Booking and Ticket Management: Provide relevant data for the admin overview.
- Testing and UAT: Supports automated and functional verification.
- Docker and Deployment: Coordinates container builds and deployment workflows.

## 8. Acceptance Criteria

- Authorized administrators can create valid categories.
- Users can retrieve available categories.
- Administrators can update existing categories.
- Eligible categories can be deleted according to the agreed reference policy.
- Empty and duplicate category names are rejected.
- Unauthorized category modifications are prevented.
- Category interfaces support desktop and mobile browsers.
- Automated tests verify category validation and CRUD functionality.
- CI workflows execute the configured project checks and report their results.

## 9. CI/CD Requirements

### Continuous Integration

- Configure GitHub Actions workflows for the shared repository.
- Run appropriate checks for pull requests and updates to integration branches.
- Install frontend and backend dependencies using lockfiles.
- Execute backend automated tests.
- Execute frontend automated tests where available.
- Run frontend lint checks.
- Build the React frontend.
- Report failed checks clearly.

### Continuous Delivery and Deployment

- Coordinate Docker image builds with the Docker and Deployment module.
- Use approved deployment environments.
- Store required credentials using protected secret configuration.
- Deploy only after required verification and approval.
- Document workflow configuration and execution results.

The final deployment strategy must be agreed with the group.
