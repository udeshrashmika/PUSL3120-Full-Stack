# EventHub - User Management Design

Author: Rehan Kahawita

## 1. User Data Model

- _id: Unique user identifier.
- fullName: Full name of the user.
- email: Unique email address used for login.
- passwordHash: Hashed password.
- role: User role (attendee, organizer or admin).
- createdAt: Account creation date.
- updatedAt: Last account update date.

## 2. Authentication Flow

### Registration
1. The user enters their registration details.
2. The server validates the submitted information.
3. The system checks whether the email already exists.
4. The password is hashed using bcrypt.
5. The user account is saved in MongoDB.

### Login
1. The user enters their email and password.
2. The server verifies the credentials.
3. A JWT is issued if the credentials are valid.
4. The user gains access to authorised features.

### Logout
1. The user selects the logout option.
2. The application removes the authentication token.
3. The user is redirected to the login page.
4. The server must invalidate the authentication session.
## 3. API Endpoints

### Authentication

- POST /api/auth/register - Creates a new user account.
- POST /api/auth/login - Allows registered users to log in.
- POST /api/auth/logout - Allows logged-in users to log out.

### User Profile

- GET /api/users/me - Retrieves the logged-in user's profile.
- PATCH /api/users/me - Updates personal profile details.
- PATCH /api/users/me/password - Changes the user's password.
- DELETE /api/users/me - Deletes the user's own account.

### Admin User Management

- GET /api/users - Retrieves the list of registered users.
- GET /api/users/:id - Retrieves details of a selected user.
- DELETE /api/users/:id - Allows an administrator to delete a user account.

Registration and login are publicly accessible. Profile 
operations and logout require authentication. Admin 
operations are restricted to administrators.

## 4. Role-Based Access Control

The system uses three roles to control access to its features.

### Attendee
- Can manage their own profile and bookings.
- Cannot access organiser or administrator features.

### Organizer
- Can manage their own events and related bookings.
- Cannot modify events owned by other organisers.
- Cannot access administrator features.

### Admin
- Can manage user accounts and event categories.
- Can access restricted administration features.

### Access Rules
- Public registration cannot create admin accounts.
- Users cannot change their own assigned role.
- Protected API routes must verify authentication and permissions.

## 5. Validation Rules

- Full name, email and password are required during registration.
- The email address must have a valid format.
- Duplicate email addresses are not allowed.
- Passwords must contain at least 15 characters.
- Only permitted roles can be assigned to users.
- The current password must be verified before changing it.
- Invalid or missing input must return a clear error message.
- Validation must be performed on both the frontend and backend.

## 6. Error Handling

- 400 Bad Request: The submitted information is invalid or incomplete.
- 401 Unauthorized: The login credentials or authentication token are invalid or missing.
- 403 Forbidden: The user does not have permission to perform the requested action.
- 404 Not Found: The requested user account cannot be found.
- 409 Conflict: The email address is already registered.
- 500 Internal Server Error: An unexpected server error has occurred.

Error messages should be clear and understandable. Sensitive
information and internal server details must not be exposed
to users.

## 7. Testing Plan

### Unit Testing
- Test registration input validation.
- Test password hashing and verification.
- Test JWT generation and verification.

### Integration Testing
- Test successful user registration.
- Test duplicate email registration.
- Test login with correct and incorrect credentials.
- Test profile updates and account deletion.
- Test access restrictions for different user roles.

### System Testing
- Test the complete registration and login process.
- Test navigation between public and protected pages.
- Test password changes and logout functionality.

### User Acceptance Testing
- Check whether users can complete account-related tasks easily.
- Collect feedback and fix identified issues.