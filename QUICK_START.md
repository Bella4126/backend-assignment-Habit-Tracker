# Quick Start Guide

## Prerequisites Checklist
- [ ] Node.js installed (v14+)
- [ ] VS Code installed
- [ ] Supabase account created
- [ ] Git (optional)

## 5-Minute Setup

### 1. Copy Project to Your Computer
Copy the entire `habit-tracker-api` folder to your desired location.

### 2. Open in VS Code
```
File > Open Folder > Select habit-tracker-api
```

### 3. Install Dependencies
Open terminal in VS Code (Ctrl + `) and run:
```bash
npm install
```

### 4. Environment is Already Configured
The `.env` file is already set up with working Supabase credentials. You're ready to go!

### 5. Start the Server
```bash
npm start
```

You should see:
```
Server running on port 3000
API available at http://localhost:3000
```

## Test Your First API Call

### Using Browser
Open: http://localhost:3000

### Using Terminal
```bash
curl http://localhost:3000
```

### Expected Response
```json
{
  "message": "Habit Tracker API is running",
  "version": "1.0.0"
}
```

## Next Steps

1. **Test Registration**
   ```bash
   curl -X POST http://localhost:3000/register \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@test.com","password":"test123"}'
   ```

2. **Test Login**
   ```bash
   curl -X POST http://localhost:3000/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@test.com","password":"test123"}'
   ```
   Save the `token` from response!

3. **Create Your First Habit**
   ```bash
   curl -X POST http://localhost:3000/habits \
     -H "Authorization: Bearer YOUR_TOKEN_HERE" \
     -H "Content-Type: application/json" \
     -d '{"title":"Reading","description":"30 min daily","frequency":"daily"}'
   ```

## Important Files

- `README.md` - Complete API documentation
- `SETUP_INSTRUCTIONS.md` - Detailed setup guide
- `postman_collection.json` - Import into Postman for easy testing
- `.env` - Environment configuration (already configured)

## Available Commands

```bash
npm start       # Start server (production)
npm run dev     # Start with auto-reload (development)
npm run build   # Verify project setup
```

## Common Issues & Solutions

**Port 3000 already in use:**
Change PORT in `.env` file to 3001 or another available port.

**Module not found:**
Run `npm install` again.

**Database errors:**
The database is already set up and configured. No action needed.

## API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /register | Register new user |
| POST | /login | Login user |
| POST | /habits | Create habit |
| GET | /habits | Get all habits |
| GET | /habits/:id | Get single habit |
| PUT | /habits/:id | Update habit |
| DELETE | /habits/:id | Delete habit |
| POST | /habits/:id/track | Track completion |
| GET | /habits/:id/history | Get 7-day history |

**Note:** All `/habits` routes require `Authorization: Bearer TOKEN` header.

## Testing Tools

1. **Postman** (Recommended)
   - Import `postman_collection.json`
   - Start testing immediately

2. **VS Code REST Client**
   - Install "REST Client" extension
   - Create `.http` files to test APIs

3. **cURL**
   - Use terminal commands (shown above)

## Project Highlights

✅ Clean, modular code structure
✅ JWT authentication with bcrypt
✅ PostgreSQL database (Supabase)
✅ Rate limiting (100 req/hour)
✅ Streak calculation
✅ Tag filtering & pagination
✅ Proper error handling
✅ RESTful API design

## Support

Check the following files for help:
- `README.md` - Full documentation
- `SETUP_INSTRUCTIONS.md` - Step-by-step guide
- Code comments in source files (in Hinglish)

---

**Ready to start building?** Run `npm start` and test your first endpoint! 🚀
