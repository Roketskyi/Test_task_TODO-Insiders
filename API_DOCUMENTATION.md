# 📡 API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

Всі захищені endpoints потребують JWT токен в заголовку:

```
Authorization: Bearer <access_token>
```

---

## 🔐 Auth Endpoints

### Register User

Реєстрація нового користувача.

**Endpoint:** `POST /auth/register`

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "name": "John Doe"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**
- `400` - Validation error
- `400` - User already exists

---

### Login

Вхід користувача.

**Endpoint:** `POST /auth/login`

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "name": "John Doe"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**
- `401` - Invalid email or password

---

### Refresh Token

Оновлення access token.

**Endpoint:** `POST /auth/refresh`

**Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errors:**
- `400` - Refresh token is required
- `401` - Invalid or expired refresh token

---

### Logout

Вихід користувача (відкликання refresh token).

**Endpoint:** `POST /auth/logout`

**Auth:** Required

**Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

### Get Current User

Отримання інформації про поточного користувача.

**Endpoint:** `GET /auth/me`

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "john@example.com",
      "name": "John Doe"
    }
  }
}
```

**Errors:**
- `401` - Unauthorized

---

## 📝 Task Endpoints

### Get All Tasks

Отримання всіх завдань користувача з можливістю фільтрації.

**Endpoint:** `GET /tasks`

**Auth:** Required

**Query Parameters:**
- `status` (optional): `todo` | `in_progress` | `done`
- `search` (optional): пошук по назві та опису

**Examples:**
```
GET /tasks
GET /tasks?status=todo
GET /tasks?search=shopping
GET /tasks?status=in_progress&search=work
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "tasks": [
      {
        "id": "uuid",
        "title": "Buy groceries",
        "description": "Milk, bread, eggs",
        "status": "todo",
        "userId": "uuid",
        "createdAt": "2024-01-01T10:00:00.000Z",
        "updatedAt": "2024-01-01T10:00:00.000Z"
      }
    ],
    "count": 1
  }
}
```

---

### Get Single Task

Отримання одного завдання.

**Endpoint:** `GET /tasks/:id`

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "task": {
      "id": "uuid",
      "title": "Buy groceries",
      "description": "Milk, bread, eggs",
      "status": "todo",
      "userId": "uuid",
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T10:00:00.000Z"
    }
  }
}
```

**Errors:**
- `400` - Invalid ID format
- `404` - Task not found

---

### Create Task

Створення нового завдання.

**Endpoint:** `POST /tasks`

**Auth:** Required

**Body:**
```json
{
  "title": "Buy groceries",
  "description": "Milk, bread, eggs",
  "status": "todo"
}
```

**Note:** `description` та `status` опціональні. Status за замовчуванням: `todo`

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "task": {
      "id": "uuid",
      "title": "Buy groceries",
      "description": "Milk, bread, eggs",
      "status": "todo",
      "userId": "uuid",
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T10:00:00.000Z"
    }
  }
}
```

**Errors:**
- `400` - Validation error (title required, max 200 chars)

---

### Update Task

Оновлення завдання.

**Endpoint:** `PUT /tasks/:id`

**Auth:** Required

**Body:**
```json
{
  "title": "Buy groceries and cook",
  "description": "Updated description",
  "status": "in_progress"
}
```

**Note:** Всі поля опціональні, оновлюються тільки надані поля.

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "task": {
      "id": "uuid",
      "title": "Buy groceries and cook",
      "description": "Updated description",
      "status": "in_progress",
      "userId": "uuid",
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T11:00:00.000Z"
    }
  }
}
```

**Errors:**
- `400` - Invalid ID format or validation error
- `404` - Task not found

---

### Delete Task

Видалення завдання.

**Endpoint:** `DELETE /tasks/:id`

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

**Errors:**
- `400` - Invalid ID format
- `404` - Task not found

---

### Get Task Statistics

Отримання статистики завдань користувача.

**Endpoint:** `GET /tasks/stats`

**Auth:** Required

**Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "total": 10,
    "todo": 3,
    "inProgress": 4,
    "done": 3
  }
}
```

---

## 🔍 Error Responses

Всі помилки повертаються в стандартному форматі:

```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Must be a valid email"
    }
  ]
}
```

### HTTP Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `404` - Not Found
- `500` - Internal Server Error

---

## 📋 Data Models

### User

```typescript
{
  id: string (UUID)
  email: string (unique)
  name: string
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Task

```typescript
{
  id: string (UUID)
  title: string (max 200 chars)
  description: string | null
  status: 'todo' | 'in_progress' | 'done'
  userId: string (UUID)
  createdAt: DateTime
  updatedAt: DateTime
}
```

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{"title":"Buy groceries","description":"Milk, bread, eggs"}'
```

### Get Tasks
```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Update Task
```bash
curl -X PUT http://localhost:5000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{"status":"done"}'
```

### Delete Task
```bash
curl -X DELETE http://localhost:5000/api/tasks/TASK_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 🔐 Security Notes

1. Access tokens expire in 15 minutes
2. Refresh tokens expire in 7 days
3. Refresh tokens are stored in database and can be revoked
4. All passwords are hashed with bcrypt (10 rounds)
5. CORS is configured for specific origin
6. Input validation on all endpoints
7. SQL injection protection via Sequelize ORM
