# Habit Tracker API

Personal Habit Tracking & Streak Management REST API built with Node.js, Express, and Supabase (PostgreSQL).

## Features

- User authentication with JWT
- Create, read, update, and delete habits
- Track daily habit completion
- View 7-day habit history
- Calculate consecutive day streaks
- Tag-based habit filtering
- Pagination support
- Rate limiting (100 requests/hour per user)

## Tech Stack

- **Language**: Node.js
- **Framework**: Express
- **Database**: PostgreSQL (Supabase)
- **Authentication**: JWT + bcrypt
- **API Testing**: Postman recommended

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Supabase account

## Installation & Setup

### 1. Clone or Download the Project

```bash
cd habit-tracker-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your credentials:

```env
PORT=3000
JWT_SECRET=your_super_secret_jwt_key_change_this
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Where to find Supabase credentials:**
- Go to [Supabase Dashboard](https://app.supabase.com)
- Select your project
- Go to Settings > API
- Copy the Project URL and anon/public key

### 4. Database Setup

The database schema is already created using Supabase migrations. It includes:
- `users` table - stores user accounts
- `habits` table - stores user habits
- `tracking_logs` table - stores daily completion logs

### 5. Run the Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start at `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:3000
```

### Authentication Routes

#### 1. Register User
```http
POST /register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2025-10-19T10:00:00Z"
  }
}
```

#### 2. Login User
```http
POST /login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Important:** Save the token! You'll need it for all habit-related requests.

---

### Habit Management Routes

**All routes below require authentication. Add the JWT token to headers:**

```http
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

#### 3. Create Habit
```http
POST /habits
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Morning Exercise",
  "description": "30 minutes workout",
  "frequency": "daily",
  "tags": ["health", "fitness"],
  "reminder_time": "07:00:00"
}
```

**Response:**
```json
{
  "message": "Habit created successfully",
  "habit": {
    "id": "uuid",
    "user_id": "uuid",
    "title": "Morning Exercise",
    "description": "30 minutes workout",
    "frequency": "daily",
    "tags": ["health", "fitness"],
    "reminder_time": "07:00:00",
    "created_at": "2025-10-19T10:00:00Z"
  }
}
```

#### 4. Get All Habits
```http
GET /habits
Authorization: Bearer YOUR_JWT_TOKEN
```

**With filters and pagination:**
```http
GET /habits?tag=health&page=1&limit=10
```

**Response:**
```json
{
  "habits": [
    {
      "id": "uuid",
      "title": "Morning Exercise",
      "description": "30 minutes workout",
      "frequency": "daily",
      "tags": ["health", "fitness"],
      "reminder_time": "07:00:00",
      "created_at": "2025-10-19T10:00:00Z"
    }
  ],
  "count": 1
}
```

#### 5. Get Single Habit
```http
GET /habits/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "habit": {
    "id": "uuid",
    "title": "Morning Exercise",
    "description": "30 minutes workout",
    "frequency": "daily",
    "tags": ["health", "fitness"],
    "reminder_time": "07:00:00",
    "created_at": "2025-10-19T10:00:00Z"
  }
}
```

#### 6. Update Habit
```http
PUT /habits/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Morning Yoga",
  "description": "45 minutes yoga session"
}
```

**Response:**
```json
{
  "message": "Habit updated successfully",
  "habit": {
    "id": "uuid",
    "title": "Morning Yoga",
    "description": "45 minutes yoga session",
    "frequency": "daily",
    "tags": ["health", "fitness"],
    "reminder_time": "07:00:00",
    "created_at": "2025-10-19T10:00:00Z"
  }
}
```

#### 7. Delete Habit
```http
DELETE /habits/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "message": "Habit deleted successfully"
}
```

---

### Habit Tracking Routes

#### 8. Track Habit (Mark as Complete for Today)
```http
POST /habits/:id/track
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "message": "Habit tracked successfully",
  "log": {
    "id": "uuid",
    "habit_id": "uuid",
    "completed_date": "2025-10-19",
    "created_at": "2025-10-19T10:00:00Z"
  }
}
```

**Note:** Can only track once per day per habit.

#### 9. Get Habit History (Last 7 Days)
```http
GET /habits/:id/history
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "habit": "Morning Exercise",
  "history": [
    {
      "id": "uuid",
      "habit_id": "uuid",
      "completed_date": "2025-10-19",
      "created_at": "2025-10-19T10:00:00Z"
    },
    {
      "id": "uuid",
      "habit_id": "uuid",
      "completed_date": "2025-10-18",
      "created_at": "2025-10-18T10:00:00Z"
    }
  ],
  "currentStreak": 2
}
```

---

## Project Structure

```
habit-tracker-api/
├── src/
│   ├── config/
│   │   └── database.js         # Supabase client configuration
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   ├── habitController.js  # Habit CRUD operations
│   │   └── trackingController.js # Habit tracking logic
│   ├── middleware/
│   │   ├── auth.js             # JWT authentication middleware
│   │   └── rateLimiter.js      # Rate limiting middleware
│   ├── routes/
│   │   ├── authRoutes.js       # Auth route definitions
│   │   └── habitRoutes.js      # Habit route definitions
│   ├── services/
│   │   ├── authService.js      # Auth business logic
│   │   ├── habitService.js     # Habit business logic
│   │   └── trackingService.js  # Tracking business logic
│   ├── utils/
│   │   └── validators.js       # Input validation helpers
│   └── app.js                  # Express app configuration
├── server.js                   # Server entry point
├── .env                        # Environment variables
├── .env.example                # Environment template
├── .gitignore                  # Git ignore file
├── package.json                # Dependencies
└── README.md                   # Documentation
```

## Error Handling

All errors return JSON with an `error` field:

```json
{
  "error": "Error message here"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

## Security Features

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens expire after 7 days
- Protected routes require valid JWT
- Rate limiting: 100 requests per hour per user
- Row Level Security (RLS) enabled on all database tables

## Testing the API

### Using Postman

1. Import the routes as a collection
2. Set environment variable for `token` after login
3. Use `{{token}}` in Authorization header

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'
```

**Create Habit:**
```bash
curl -X POST http://localhost:3000/habits \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Reading","description":"30 min daily","frequency":"daily"}'
```

## Database Schema

### Users Table
```sql
- id (uuid, primary key)
- name (text)
- email (text, unique)
- password (text, hashed)
- created_at (timestamptz)
```

### Habits Table
```sql
- id (uuid, primary key)
- user_id (uuid, foreign key -> users)
- title (text)
- description (text)
- frequency (text: 'daily' | 'weekly')
- tags (text array)
- reminder_time (time)
- created_at (timestamptz)
```

### Tracking Logs Table
```sql
- id (uuid, primary key)
- habit_id (uuid, foreign key -> habits)
- completed_date (date)
- created_at (timestamptz)
- UNIQUE constraint on (habit_id, completed_date)
```

## Bonus Features Implemented

✅ Streak calculation (consecutive days completed)
✅ Tags support with filtering (`GET /habits?tag=health`)
✅ Habit reminder time storage
✅ Pagination (`GET /habits?page=1&limit=10`)
✅ Rate limiting (100 requests/hour/user)

## Troubleshooting

**"Access token required" error:**
- Make sure you're sending the Authorization header
- Format: `Authorization: Bearer YOUR_TOKEN`

**"Invalid or expired token":**
- Token expires after 7 days, login again to get a new token

**"Habit already tracked for today":**
- You can only track a habit once per day
- Try again tomorrow or check the history

**Connection errors:**
- Verify your `.env` file has correct Supabase credentials
- Check your internet connection

## License

ISC

## Support

For issues or questions, please check the code comments or API documentation above.
