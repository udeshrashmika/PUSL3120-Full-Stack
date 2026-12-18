# EventHub - User Management Requirements

Author: Rehan Kahawita
Role: Member 1 - User Management & Authentication

## 1. Target Users

EventHub is designed for three main types of users:

- Attendees: People who want to find events, book tickets
  and manage their bookings.
- Event Organizers: People who create events, manage event
  details and keep track of bookings.
- Administrators: People who manage user accounts and
  oversee the system.


## 2. Functional Requirements

- Users can create an account.
- Registered users can log in and log out.
- Users can view and update their profiles.
- Users can change their passwords.
- Administrators can view and manage user accounts.
- The system restricts access based on user roles.
- Users can delete their accounts, subject to system rules.

## 3. Non-Functional Requirements

- Usability: The user interface should be simple and easy to navigate.
- Performance: The system should respond to user requests efficiently.
- Security: User credentials and personal information must be protected.
- Reliability: The system should handle errors without unexpected failures.
- Responsiveness: The interface should support desktop and mobile browsers.
- Maintainability: The code should be organised and easy to maintain.

## 4. User Roles

### Attendee
- Browse and search for events.
- Book tickets and view personal bookings.
- Manage personal profile information.

### Event Organizer
- Create and manage their own events.
- Manage event tickets, venues and schedules.
- View bookings related to their events.

### Administrator
- Manage user accounts.
- Manage event categories.
- Monitor and manage platform activities.

## 5. CRUD Operations

- Create: Allows a new user to register an account.
- Read: Allows users to view their profiles and administrators to view user details.
- Update: Allows users to edit their profile information.
- Delete: Allows an account to be deleted by an authorised user.

## 6. Security Considerations

- User passwords must be hashed using bcrypt before storing them in the database.
- JWT will be used for user authentication.
- User input must be validated before processing.
- Protected pages and API routes should only be accessible to authorised users.
- Users should only have access to features allowed by their roles.
- Sensitive information must not be included in API responses.
- Database credentials and secret keys must be stored in environment variables.

## 7. Acceptance Criteria

- A new user can register using valid information.
- Registration with an existing email address is rejected.
- Registered users can log in using valid credentials.
- Invalid login attempts are rejected.
- Users can view and update their own profiles.
- Users can change their passwords.
- Authorised users can delete accounts according to system rules.
- Unauthorised access to protected routes is prevented.
- Administrators can manage user accounts.
- Passwords are not stored as plain text.

- Users can log out and end their authenticated session.
- Public registration cannot create administrator accounts.