# EventHub - Category Management Design

Author: Isuruni Karunathilaka

## 1. Category Data Model

Collection name: categories

- _id: Unique MongoDB identifier for each category.
- name: Required category name.
- normalizedName: Normalized name used to prevent duplicate categories.
- description: Optional information about the category.
- createdAt: Date and time the category was created.
- updatedAt: Date and time the category was last updated.

Category names must be unique regardless of letter case.
A unique database index will be used on normalizedName.

## 2. Database Relationships

The Category and Event entities are intended to use a one-to-many relationship.

- One category can contain multiple events.
- Each event belongs to a selected category.
- Events reference categories using a MongoDB ObjectId.
- Organizers can select an existing category when managing events.
- The backend must verify that the selected category exists.
- Categories linked to existing events should not be deleted unless the agreed deletion policy allows it.

The category reference field and deletion policy must be confirmed with the Event Management module.

## 3. API Endpoints

### Category Management

- GET /api/categories - Retrieve all available categories.
- GET /api/categories/:id - Retrieve a selected category.
- POST /api/categories - Create a new category.
- PATCH /api/categories/:id - Update category information.
- DELETE /api/categories/:id - Delete an eligible category.

Category creation and update requests can contain a name and description.

The backend generates normalizedName from the submitted category name.

### Related Features

- GET /api/overview/admin - Retrieve authorized platform summaries.
- GET /api/events - Retrieve events using the shared Event Management API.
- PATCH /api/events/:id - Update event information using the shared API.

Saved events endpoints will be confirmed with the User Management module.

## 4. Authorization Rules

### Attendees

- Can view available event categories.
- Can browse events by category.
- Cannot create, update or delete categories.

### Organizers

- Can view and select available categories.
- Cannot modify category information.

### Administrators

- Can create new categories.
- Can view and update existing categories.
- Can delete eligible categories.

### Backend Access Control

- Category modification requires authentication.
- Administrator permissions must be verified before performing write operations.
- Category identifiers must be validated.
- Unauthorized requests must be rejected.
- Shared authentication and authorization middleware should be reused.

## 5. Data Validation

## 6. Error Handling

## 7. Frontend Interface Design

## 8. Testing Plan

## 9. CI/CD Architecture

## 10. Deployment Integration
