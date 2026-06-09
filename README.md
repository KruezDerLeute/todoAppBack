# TaskFlow — Todo App

A full-stack task management application built with **Node.js + Express + TypeScript + MongoDB** (backend) and **Next.js** (frontend).

---

## Project Structure

```
todoApp/
├── todoAppBack/       # Express + TypeScript API
│   ├── src/
│   │   ├── index.ts
│   │   ├── env.ts
│   │   ├── app.ts
│   │   ├── authroutes.ts
│   │   ├── taskRoutes.ts
│   │   └── model/
│   │       ├── user.ts
│   │       └── task.ts
│   └── .env
└── todoAppFront/      # Next.js frontend
    └── src/
        ├── app/
        │   ├── login/
        │   ├── register/
        │   ├── dashboard/
        │   └── tasks/
        │       ├── new/
        │       └── [id]/
        └── lib/
            └── api.js
```

---

## Backend

### Quick Start

**Prerequisites:** Node.js, npm, MongoDB Atlas connection string.

Create a `.env` file at `todoAppBack/`:

```env
PORT=3000
ATLAS_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/todoApp
JWT_SECRET=your_secret_key
CROSSITE_ORIGIN=http://localhost:3001
```

```bash
cd todoAppBack
npm install
npm run dev
```

---

### API Endpoints

#### Auth

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login and get JWT token | No |

#### Tasks

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/tasks` | List tasks with filtering, sorting, pagination | Yes |
| GET | `/tasks/:tid` | Get a single task by ID | Yes |
| POST | `/tasks` | Create a new task | Yes |
| PUT | `/tasks/:tid` | Update a task | Yes |
| DELETE | `/tasks/:tid` | Delete a task | Yes |

All `/tasks` endpoints require the header:
```
Authorization: Bearer <token>
```

---

### Request & Response Examples

#### POST `/auth/register`
```json
// Request body
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "s3cret"
}

// Response 201
{ "token": "<jwt-token>" }
```

#### POST `/auth/login`
```json
// Request body
{
  "email": "alice@example.com",
  "password": "s3cret"
}

// Response 200
{ "token": "<jwt-token>" }
```

#### GET `/tasks`

Supports query parameters:

| Param | Type | Description | Default |
|-------|------|-------------|---------|
| `page` | number | Page number | `1` |
| `limit` | number | Tasks per page | `8` |
| `priority` | string | Filter by `low`, `medium`, `high` | — |
| `status` | string | Filter by `pending`, `in-progress`, `completed` | — |
| `category` | string | Filter by category (case-insensitive) | — |
| `sort` | string | Sort field: `createdAt`, `deadline`, `priority` | `createdAt` |
| `order` | string | `asc` or `desc` | `desc` |

```
GET /tasks?page=1&limit=8&priority=high&sort=deadline&order=asc
```

```json
// Response 200
{
  "tasks": [ /* array of task objects */ ],
  "total": 42,
  "currentPage": 1,
  "totalPages": 6
}
```

#### POST `/tasks`
```json
// Request body
{
  "title": "Buy milk",
  "description": "2 litres",
  "priority": "low",
  "status": "pending",
  "category": "Personal",
  "deadline": "2026-06-15"
}

// Response 201
{
  "task": {
    "_id": "6123...",
    "title": "Buy milk",
    "description": "2 litres",
    "priority": "low",
    "status": "pending",
    "category": "Personal",
    "deadline": "2026-06-15T00:00:00.000Z",
    "user": "605a...",
    "createdAt": "2026-06-09T...",
    "modifiedAt": "2026-06-09T..."
  }
}
```

---

### Data Models

#### User
| Field | Type | Notes |
|-------|------|-------|
| `name` | String | Required |
| `email` | String | Required, unique |
| `password` | String | Bcrypt hashed |
| `createdAt` | Date | Auto |

#### Task
| Field | Type | Notes |
|-------|------|-------|
| `title` | String | Required |
| `description` | String | — |
| `priority` | String | `low` \| `medium` \| `high` |
| `status` | String | `pending` \| `in-progress` \| `completed` |
| `category` | String | — |
| `deadline` | Date | — |
| `user` | ObjectId | Ref to User |
| `createdAt` | Date | Auto |
| `modifiedAt` | Date | Auto |

---

## Frontend

### Quick Start

```bash
cd todoAppFront
npm install
npm run dev   # runs on http://localhost:3001
```

### Pages

| Route | Description |
|-------|-------------|
| `/login` | Sign in with email and password |
| `/register` | Create a new account |
| `/dashboard` | View, filter, sort, paginate tasks. Click a task to mark complete. |
| `/tasks/new` | Create a new task |
| `/tasks/[id]` | Edit an existing task |

---

## Sequence Diagrams

### Authentication

```mermaid
sequenceDiagram
    participant Client
    participant Server
    participant MongoDB

    Client->>Server: POST /auth/register (name, email, password)
    Server->>MongoDB: findOne({ email })
    MongoDB-->>Server: null (not found)
    Server->>MongoDB: create User (hashed password)
    MongoDB-->>Server: user document
    Server-->>Client: 201 { token }

    Client->>Server: POST /auth/login (email, password)
    Server->>MongoDB: findOne({ email })
    MongoDB-->>Server: user document
    Server->>Server: bcrypt.compare(password, hash)
    Server-->>Client: 200 { token }
```

### Task Operations

```mermaid
sequenceDiagram
    participant Client
    participant Server
    participant MongoDB

    Client->>Server: GET /tasks?page=1&limit=8&priority=high (Bearer token)
    Server->>Server: jwt.verify(token) → { id }
    Server->>MongoDB: Task.find({ user: id, priority: "high" }).skip(0).limit(8)
    MongoDB-->>Server: tasks[], total count
    Server-->>Client: 200 { tasks, total, currentPage, totalPages }

    Client->>Server: POST /tasks (Bearer token)
    Server->>Server: jwt.verify(token) → { id }
    Server->>MongoDB: Task.create({ ...body, user: id })
    MongoDB-->>Server: task document
    Server-->>Client: 201 { task }

    Client->>Server: PUT /tasks/:tid (Bearer token)
    Server->>MongoDB: Task.findByIdAndUpdate(tid, { $set: body })
    MongoDB-->>Server: updated task
    Server-->>Client: 200 { task }

    Client->>Server: DELETE /tasks/:tid (Bearer token)
    Server->>MongoDB: Task.findByIdAndDelete(tid)
    MongoDB-->>Server: deleted task
    Server-->>Client: 200 { message: "Task deleted" }
```

---

## Notes

- JWT tokens expire after **7 days**. After expiry the user is redirected to `/login`.
- Passwords are hashed with **bcrypt** (10 salt rounds) and never returned in responses.
- Task ownership is enforced via the JWT — users can only access their own tasks.
- CORS is configured via `CROSSITE_ORIGIN` in `.env`. Set to `http://localhost:3001` for local development.
