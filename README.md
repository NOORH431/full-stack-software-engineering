# full-stack-software-engineering
# Community Platform API

## Project Overview

The Community Platform API is a backend application developed using NestJS, TypeScript, MongoDB, and Mongoose.

It provides functionality for users to register, create communities, search for communities, and become members of communities.

The application uses MongoDB to store user, community, and membership information.

## Technologies Used

- Node.js
- TypeScript
- NestJS
- MongoDB Atlas
- Mongoose
- class-validator
- class-transformer

## Project Structure

```text
apps/
└── api/
    ├── src/
    │   ├── core/
    │   │   ├── communities/
    │   │   │   ├── communities.controller.ts
    │   │   │   ├── communities.module.ts
    │   │   │   ├── communities.service.ts
    │   │   │   ├── community.schema.ts
    │   │   │   ├── membership.schema.ts
    │   │   │   ├── create-community.dto.ts
    │   │   │   └── join-community.dto.ts
    │   │   └── users/
    │   │       ├── users.controller.ts
    │   │       ├── users.module.ts
    │   │       ├── users.service.ts
    │   │       ├── user.schema.ts
    │   │       └── create-user.dto.ts
    │   ├── app.module.ts
    │   └── main.ts
    ├── .env.example
    ├── package.json
    └── .gitignore
```

## Database Design

The application uses three main MongoDB collections:

### 1. Users

Stores registered user information, including:

- Name
- Email address
- Profile biography
- Skills

Profile information and skills are embedded in the User document.

### 2. Communities

Stores community information, including:

- Name
- Description
- Type
- Unique slug

A text index is used to support searching communities by name and description.

Supported community types:

- education
- technology
- business
- social

### 3. Memberships

Stores relationships between users and communities.

Each membership contains:

- User reference
- Community reference
- Role (admin or member)

A compound unique index prevents the same user from joining the same community more than once.

The user who creates a community automatically becomes its administrator.

## Installation and Setup

### Requirements

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/NOORH431/full-stack-software-engineering.git
```

### 2. Navigate to the API directory

```bash
cd full-stack-software-engineering/apps/api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `apps/api` directory.

Use the following example:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

Replace the MongoDB URI with your own connection string.

**Important:** Never upload your real `.env` file or database credentials to GitHub.

### 5. Start the development server

```bash
npm run start:dev
```

The API runs at:

```text
http://localhost:3000/api
```

## API Endpoints

### User Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users` | Register a new user |
| GET | `/api/users/:id` | Retrieve a user by ID |

Example user registration:

```json
{
  "name": "Noor Hassan",
  "email": "noor@example.com",
  "profile": {
    "bio": "Software engineering student",
    "skills": ["TypeScript", "NestJS"]
  }
}
```

### Community Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/communities` | Create a community |
| GET | `/api/communities` | Retrieve all communities |
| GET | `/api/communities/:id` | Retrieve a community by ID |
| GET | `/api/communities?search=keyword` | Search communities |
| POST | `/api/communities/:id/members` | Join a community |

Example community creation:

```json
{
  "name": "Technology Learning Community",
  "description": "A community for people learning software development",
  "type": "technology",
  "userId": "YOUR_EXISTING_USER_OBJECT_ID"
}
```

Example joining a community:

```json
{
  "userId": "YOUR_EXISTING_USER_OBJECT_ID"
}
```

Replace the example user ID with the ID of an existing user in the database.

## Validation and Error Handling

The application uses NestJS ValidationPipe together with class-validator to validate incoming request data.

Validation features include:

- Required fields
- String length validation
- Email validation
- Allowed community types
- MongoDB ObjectId validation
- Rejection of unexpected request properties

The API also handles common errors:

| Status Code | Meaning |
|---|---|
| 400 | Invalid request or ID |
| 404 | User or community not found |
| 409 | Duplicate email or membership |
| 500 | Internal server error |

## Testing

The API endpoints can be tested using:

- Postman
- PowerShell
- Other HTTP clients

Example PowerShell request:

```powershell
Invoke-RestMethod "http://localhost:3000/api/communities"
```

## Project Repository

GitHub:

https://github.com/NOORH431/full-stack-software-engineering

## Author

**Noor Hassan**

Power Learn Project (PLP)  
Full-Stack Software Engineering Programme

## License

This project was developed as part of a software engineering learning assignment.
