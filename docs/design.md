# Community Platform — Design Document

## 1. User Stories

1. As a resident, I want to see what is happening in my community, so that I can understand its challenges and contribute to solving them.

2. As a student, I want to create a profile and list my skills, so that community members can discover me for job opportunities.

3. As a community admin, I want to update and maintain the community rules, so that members understand what behaviour is expected and can participate respectfully.

4. As a platform admin, I want to manage users and communities, so that I can maintain a safe and well-organized platform.

5. As a community moderator, I want to remove inappropriate posts and handle reports, so that community members can participate safely.

6. As a community member, I want to join communities that interest me, so that I can connect and collaborate with other people.

7. As a user, I want to receive notifications about important community activities, so that I can stay informed.

## 2. Roles

The application has two levels of roles.

### Platform-Level Roles

- **Platform Member:** Can use the platform, join communities, and edit their own profile.
- **Platform Admin:** Can manage platform users and communities and perform administrative tasks across the platform.

### Community-Level Roles

- **Community Member:** Can view and participate in a community.
- **Community Moderator:** Can remove inappropriate posts and handle reports within their assigned community.
- **Community Admin:** Can manage a specific community, update its details, and manage its members.

**Important:** Community roles belong to a user's membership, not directly to the user account. The same user can be an admin in one community and an ordinary member in another community.

## 3. Entities

The application has five main entities.

### 3.1 User

Represents a person who has an account on the platform.

Fields:
- `id`
- `name`
- `email`
- `password`
- `profile`

### 3.2 Community

Represents a group where people can connect and collaborate.

Fields:
- `id`
- `name`
- `description`
- `type`
- `createdAt`

### 3.3 Membership

Connects a user to a community and stores the user's role in that community.

Fields:
- `id`
- `userId`
- `communityId`
- `role`

### 3.4 Notification

Represents a message or alert sent to a user.

Fields:
- `id`
- `userId`
- `message`
- `isRead`

### 3.5 AuditLog

Records important actions performed by users on the platform.

Fields:
- `id`
- `userId`
- `action`
- `createdAt`

### Entity Relationships

- One User can have many Membership records.
- One Community can have many Membership records.
- Users and Communities have a many-to-many relationship through Membership.
- One User can receive many Notifications.
- One User can perform many actions recorded in AuditLog.

## 4. API

The application uses REST API endpoints to allow the frontend and backend to communicate.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/communities?search=umoja` | Get communities, optionally searching by name |
| GET | `/api/communities/:id` | Get one community by ID |
| POST | `/api/communities` | Create a new community |
| PATCH | `/api/communities/:id` | Update a community |
| POST | `/api/communities/:id/members` | Add a member to a community |
| GET | `/api/users/me` | Get the currently authenticated user's details |
| PATCH | `/api/users/me/profile` | Update the current user's profile |

### HTTP Status Codes

- `200 OK` — Request completed successfully.
- `201 Created` — A resource was created successfully.
- `400 Bad Request` — The request contains invalid data.
- `401 Unauthorized` — Authentication is required.
- `403 Forbidden` — The user does not have permission.
- `404 Not Found` — The requested resource does not exist.
- `409 Conflict` — The request conflicts with existing data.
- `500 Internal Server Error` — An unexpected server error occurred.

### Implementation Scope

For Week 1, the Communities Module implements:

- GET `/api/communities`
- GET `/api/communities/:id`
- POST `/api/communities`

The other endpoints are included in the overall API design and will be implemented in later development stages.