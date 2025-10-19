# Setup Instructions for VS Code

## Step 1: Open Project in VS Code

1. Open VS Code
2. Click `File` > `Open Folder`
3. Select the `habit-tracker-api` folder
4. Click `Select Folder`

## Step 2: Install Node.js (if not installed)

1. Download from: https://nodejs.org/
2. Install the LTS version
3. Verify installation by opening terminal in VS Code:
   ```bash
   node --version
   npm --version
   ```

## Step 3: Install Dependencies

1. Open terminal in VS Code (`` Ctrl + ` `` or View > Terminal)
2. Run:
   ```bash
   npm install
   ```
3. Wait for all packages to install

## Step 4: Setup Supabase Database

1. Go to https://app.supabase.com
2. Create a new project (or use existing)
3. Wait for project to be ready
4. Go to Settings > API
5. Copy:
   - Project URL
   - anon/public key

## Step 5: Configure Environment Variables

1. Rename `.env.example` to `.env`
2. Open `.env` file
3. Update with your values:
   ```env
   PORT=3000
   JWT_SECRET=your_random_secret_key_min_32_characters_long
   SUPABASE_URL=your_supabase_project_url_here
   SUPABASE_ANON_KEY=your_supabase_anon_key_here
   ```
4. Save the file

**Note:** The database tables are already created via Supabase migrations.

## Step 6: Run the Server

In VS Code terminal, run:

```bash
npm run dev
```

You should see:
```
Server running on port 3000
API available at http://localhost:3000
```

## Step 7: Test the API

### Option A: Using Postman
1. Download Postman: https://www.postman.com/downloads/
2. Create a new request
3. Test the health check:
   - Method: GET
   - URL: `http://localhost:3000`
   - Click Send

### Option B: Using VS Code REST Client Extension
1. Install "REST Client" extension in VS Code
2. Create a file `test.http`
3. Add:
   ```http
   ### Health Check
   GET http://localhost:3000

   ### Register User
   POST http://localhost:3000/register
   Content-Type: application/json

   {
     "name": "Test User",
     "email": "test@example.com",
     "password": "password123"
   }

   ### Login
   POST http://localhost:3000/login
   Content-Type: application/json

   {
     "email": "test@example.com",
     "password": "password123"
   }
   ```
4. Click "Send Request" above each request

### Option C: Using cURL in Terminal
```bash
curl http://localhost:3000
```

## Step 8: Test Full Flow

1. **Register a user** (POST /register)
2. **Login** (POST /login) - Save the token from response
3. **Create a habit** (POST /habits) - Use token in Authorization header
4. **Track the habit** (POST /habits/:id/track)
5. **View history** (GET /habits/:id/history)

## Important Notes

- Server runs on port 3000 by default
- JWT tokens expire after 7 days
- You can only track a habit once per day
- All habit routes require authentication

## Troubleshooting

**"Cannot find module" error:**
```bash
npm install
```

**"Port 3000 is already in use":**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

**Database connection error:**
- Check your SUPABASE_URL and SUPABASE_ANON_KEY in .env
- Make sure Supabase project is active

**"Invalid token" error:**
- Make sure you're using the format: `Authorization: Bearer YOUR_TOKEN`
- Check that token hasn't expired (7 days validity)

## VS Code Extensions (Recommended)

1. **REST Client** - Test API directly in VS Code
2. **Thunder Client** - Alternative to Postman
3. **ESLint** - Code quality
4. **Prettier** - Code formatting

## Project Structure Quick Reference

```
src/
├── config/          # Database configuration
├── controllers/     # Request handlers
├── middleware/      # Auth & rate limiting
├── routes/          # API routes
├── services/        # Business logic
└── utils/          # Helper functions
```

## Next Steps

- Read `README.md` for complete API documentation
- Check example requests/responses
- Test all endpoints using Postman or REST Client
- Build your frontend or mobile app to consume this API

Good luck with your assignment! 🚀
