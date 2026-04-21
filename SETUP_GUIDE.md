# Hostel Management System - Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Manual Setup](#manual-setup)
4. [Database Setup](#database-setup)
5. [Backend Configuration](#backend-configuration)
6. [Frontend Configuration](#frontend-configuration)
7. [Running the Application](#running-the-application)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have installed:

- **Node.js** v16 or higher ([Download](https://nodejs.org/))
  ```bash
  node --version  # v16.0.0 or higher
  npm --version   # 7.0.0 or higher
  ```

- **PostgreSQL** v12 or higher ([Download](https://www.postgresql.org/download/))
  ```bash
  psql --version  # PostgreSQL 12.0 or higher
  ```

- **Git** (optional, for version control)
  ```bash
  git --version
  ```

---

## Quick Start (Docker)

If you have Docker installed, the easiest way is:

```bash
# Navigate to project root
cd "Hostel Management System"

# Build and start all services
docker-compose up --build

# In another terminal, run migrations
docker-compose exec backend npm run migrate
```

Access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Database: localhost:5432

---

## Manual Setup

### Step 1: Install Dependencies

#### Backend
```bash
cd backend
npm install
cd ..
```

#### Frontend
```bash
cd frontend
npm install
cd ..
```

---

### Step 2: PostgreSQL Setup

#### On Windows:

1. **Start PostgreSQL Service**
   - Open Services (services.msc)
   - Find "postgresql-x64" and ensure it's running

2. **Create Database**
   ```bash
   # Open Command Prompt
   psql -U postgres
   ```
   
   In psql:
   ```sql
   CREATE DATABASE hostel_management;
   \q
   ```

#### On macOS:

```bash
# If using Homebrew
brew services start postgresql

# Create database
psql postgres
```

In psql:
```sql
CREATE DATABASE hostel_management;
\q
```

#### On Linux:

```bash
sudo service postgresql start

# Connect to PostgreSQL
sudo -u postgres psql
```

In psql:
```sql
CREATE DATABASE hostel_management;
\q
```

---

### Step 3: Load Database Schema

```bash
# From project root
cd backend

# On Windows
psql -U postgres -d hostel_management -f src/database/schema.sql

# On macOS/Linux
psql -U postgres -d hostel_management -f src/database/schema.sql
```

**Verify the schema was loaded:**
```bash
psql -U postgres -d hostel_management

# In psql, list all tables
\dt

# Should show all tables: users, hostels, students, rooms, beds, etc.
\q
```

---

## Backend Configuration

### Step 1: Create Environment File

```bash
cd backend
cp .env.example .env
```

### Step 2: Configure .env File

Edit `backend/.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hostel_management
DB_USER=postgres
DB_PASSWORD=password  # Change this to your PostgreSQL password

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# File Upload
FILE_UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
```

### Step 3: Verify Database Connection

```bash
# In backend directory
npm run dev
```

You should see:
```
🚀 Server running on port 5000
```

If you see database connection errors, verify:
- PostgreSQL is running
- DB_HOST, DB_PORT, DB_USER, DB_PASSWORD are correct
- Database `hostel_management` exists

---

## Frontend Configuration

### Step 1: Create Environment File

```bash
cd frontend
echo VITE_API_URL=http://localhost:5000/api > .env.local
```

Or create `.env.local`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 2: Verify Installation

```bash
npm install
npm run dev
```

You should see:
```
VITE v5.0.8 ready in 123 ms

➜  Local:   http://localhost:3000/
```

---

## Running the Application

### Terminal 1: Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
🚀 Server running on port 5000
📝 API Documentation: http://localhost:5000/api-docs
```

### Terminal 2: Frontend Application

```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v5.0.8 ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### Terminal 3: Test API (Optional)

```bash
# Health check
curl http://localhost:5000/api/health

# Should return:
# {"message":"Server is running","timestamp":"2024-XX-XXTHH:MM:SS.sssZ"}
```

---

## Testing the System

### 1. Register a New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "AdminPass123",
    "role": "Super Admin",
    "phone": "9876543210"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "AdminPass123"
  }'
```

Save the returned token.

### 3. Create a Hostel

```bash
curl -X POST http://localhost:5000/api/hostels \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Boys Hostel A",
    "location": "Campus Area",
    "address": "123 College Street",
    "contact": "9876543210"
  }'
```

---

## Build for Production

### Backend

```bash
cd backend
npm run build
```

This creates a `dist` folder with compiled JavaScript.

To run the production build:
```bash
npm start
```

### Frontend

```bash
cd frontend
npm run build
```

This creates a `dist` folder with optimized production files.

To preview the production build:
```bash
npm run preview
```

---

## Troubleshooting

### Problem: Cannot Connect to Database

**Solution:**
```bash
# Check if PostgreSQL is running
# On Windows: Services → postgresql-x64 should be running
# On macOS: brew services list
# On Linux: sudo service postgresql status

# Test connection manually
psql -U postgres -h localhost -d hostel_management

# If password error, reset PostgreSQL password
```

### Problem: Port Already in Use

**Solution:**
```bash
# Find process using port 5000 (Backend)
# On Windows:
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or change PORT in .env
```

### Problem: Module Not Found

**Solution:**
```bash
# Clean and reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Clear npm cache if needed
npm cache clean --force
npm install
```

### Problem: TypeScript Compilation Errors

**Solution:**
```bash
# Update TypeScript
npm install -g typescript@latest
npm install --save-dev typescript@latest

# Rebuild
npm run build
```

### Problem: CORS Errors

**Solution:**
- Ensure backend has CORS enabled (it should by default)
- Check that frontend is accessing correct API URL in .env.local
- Ensure both frontend and backend are running

### Problem: Token Expires Quickly

**Solution:**
- Change JWT_EXPIRE in backend/.env
- Default is 7d (7 days)
- Other options: 1h, 24h, 30d, etc.

---

## Next Steps

After successful setup:

1. **Create Sample Data**
   - Register users with different roles
   - Create hostels
   - Add students
   - Create rooms and beds

2. **Explore API Endpoints**
   - Reference [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
   - Test endpoints with Postman or cURL

3. **Build Frontend Components**
   - Implement login page
   - Create student management dashboard
   - Build room allocation interface
   - Add payment tracking

4. **Add Features**
   - Email notifications
   - SMS alerts
   - File uploads for documents
   - Reporting and analytics

5. **Deploy**
   - Choose hosting (Heroku, AWS, Azure, DigitalOcean)
   - Set up CI/CD pipelines
   - Configure production environment

---

## Support

For issues:
1. Check the Troubleshooting section
2. Review [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. Check PostgreSQL logs
4. Check browser console for frontend errors

---

## License

MIT License - See LICENSE file for details.
