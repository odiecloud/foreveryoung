# Forever Young Tours - Complete Setup & Deployment Guide

## 📋 Table of Contents
1. [MySQL Database Setup](#mysql-setup)
2. [Environment Configuration](#env-setup)
3. [Running Backend Server](#backend-setup)
4. [Running Frontend Server](#frontend-setup)
5. [Complete Testing Checklist](#testing-checklist)

---

## 🗄️ MySQL Database Setup {#mysql-setup}

### Step 1: Create the Database
Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE fytnew CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 2: Import the SQL Schema
Navigate to your project directory and run:

**On Windows (Command Prompt or PowerShell):**
```bash
mysql -u root -p fytnew < old_version/fytnew.sql
```

**On Mac/Linux:**
```bash
mysql -u root -p fytnew < old_version/fytnew.sql
```

When prompted, enter your MySQL root password.

### Step 3: Verify Tables Were Created
Connect to the database and check:

```sql
USE fytnew;
SHOW TABLES;
```

You should see these 6 tables:
- `users`
- `regions`
- `countries`
- `tours`
- `tour_schedules`
- `bookings`

If you want to check the full schema:
```sql
DESCRIBE users;
DESCRIBE regions;
DESCRIBE countries;
DESCRIBE tours;
DESCRIBE tour_schedules;
DESCRIBE bookings;
```

---

## 🔧 Environment Configuration {#env-setup}

### Backend Environment (.env)

**File location:** `backend/.env`

Create or update the `.env` file (copy from `.env.example` if starting fresh):

```env
# Database Configuration
DB_HOST=localhost          # MySQL host (usually localhost)
DB_PORT=3306              # MySQL port (default: 3306)
DB_NAME=fytnew            # Database name (must match created database)
DB_USER=root              # MySQL username
DB_PASS=your_password     # MySQL password (change to your password)
DB_DIALECT=mysql          # Database dialect

# Server Configuration
PORT=5000                 # Backend port (keep at 5000)
NODE_ENV=development      # Environment (development/production)

# Security
JWT_SECRET=your_secret_key_here_change_this   # Change to a secure random string
CORS_ORIGIN=http://localhost:3000             # Frontend URL

# Optional: Add more as needed
API_VERSION=v1
LOG_LEVEL=debug
```

**⚠️ Important:** Replace `your_password` with your actual MySQL password!

### Frontend Environment (.env)

**File location:** `frontend/.env`

Create or update the `.env` file (copy from `.env.example` if starting fresh):

```env
VITE_API_URL=http://localhost:5000/api    # Backend API URL
VITE_APP_NAME=Forever Young Tours          # App name for display
```

---

## 🚀 Running the Backend {#backend-setup}

### Prerequisites:
- Node.js v18+ installed
- MySQL running and `fytnew` database created
- `.env` file configured in `backend/` folder
- Dependencies installed (`npm install` in backend folder)

### Option 1: Using npm scripts (Recommended)

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm run dev
```

Expected output:
```
Server running on http://localhost:5000
Connected to database fytnew
```

### Option 2: Using node directly

```bash
cd backend
node src/server.js
```

### Verify Backend is Running

Test in a new terminal:
```bash
curl http://localhost:5000/api/health
```

Or visit: `http://localhost:5000/api/health`

Expected response:
```json
{"status":"OK","timestamp":"2026-03-25T..."}
```

### Common Backend Issues

**Error: "Cannot find module"**
- Solution: Run `npm install` in the backend folder

**Error: "ECONNREFUSED" on port 5000**
- Solution: Port is already in use. Either kill the process using port 5000 or change `PORT` in `.env`

**Error: "ER_ACCESS_DENIED_FOR_USER"**
- Solution: Check `DB_USER` and `DB_PASS` in `.env` - verify MySQL credentials

**Error: "ER_BAD_DB_ERROR"**
- Solution: Database doesn't exist. Run the `CREATE DATABASE` command again or import the SQL file

---

## 💻 Running the Frontend {#frontend-setup}

### Prerequisites:
- Node.js v18+ installed
- `.env` file configured in `frontend/` folder
- Dependencies installed (`npm install` in frontend folder)
- Backend running on http://localhost:5000 (optional for development, but recommended)

### Option 1: Using npm scripts (Recommended)

**Terminal 2 - Start Frontend Server:**
```bash
cd frontend
npm run dev
```

Expected output:
```
VITE v5.0.8 ready in XXX ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

### Option 2: Build for production

```bash
cd frontend
npm run build
```

This creates a `dist/` folder with optimized production files.

### Access the Application

Open your browser and go to:
```
http://localhost:3000
```

You should see the Forever Young Tours homepage!

---

## 🔗 Complete Workflow - Start Everything

### Method 1: Using separate terminals (Best for Development)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Wait for "Server running on http://localhost:5000"

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Wait for "Local: http://localhost:3000"

**Terminal 3 - Verify (Optional):**
```bash
# Test backend health
curl http://localhost:5000/api/health

# Open browser to
http://localhost:3000
```

### Method 2: Using the setup script (One-time setup)

**Windows:**
```bash
setup.bat
```

**Mac/Linux:**
```bash
bash setup.sh
```

Then follow the prompts.

---

## ✅ Testing Checklist {#testing-checklist}

### Database Testing
- [ ] Can connect to `fytnew` database
- [ ] All 6 tables exist (users, regions, countries, tours, tour_schedules, bookings)
- [ ] Can query data from tables

### Backend Testing (Port 5000)
- [ ] Health check endpoint works: `http://localhost:5000/api/health`
- [ ] Can fetch tours: `http://localhost:5000/api/tours`
- [ ] Can fetch countries: `http://localhost:5000/api/countries`
- [ ] Can fetch regions: `http://localhost:5000/api/regions`
- [ ] Can register user: `POST http://localhost:5000/api/users/register`
- [ ] No CORS errors in console

### Frontend Testing (Port 3000)
- [ ] Site loads at `http://localhost:3000`
- [ ] Navigation bar works (click all menu items)
- [ ] Home page displays featured tours
- [ ] Tours page loads and shows tour list
- [ ] All 18 pages are accessible via routes
- [ ] Contact form is interactive
- [ ] Login/Register pages are accessible
- [ ] Mobile menu works (responsive design)
- [ ] Images load correctly
- [ ] API calls work (check Network tab in DevTools)

### Visual Testing
- [ ] Colors match original design (#0ea5e9 blue, #0284c7, #0369a1)
- [ ] Typography is correct (Inter font)
- [ ] Homepage layout is clean
- [ ] Cards display properly
- [ ] Responsive design works on mobile

### Integration Testing
- [ ] Frontend can communicate with backend
- [ ] No CORS errors when fetching data
- [ ] Session storage works (login/register)
- [ ] Bookings can be created

---

## 📁 Project Structure

```
foreveryoung/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── pages/           # 18 page components
│   │   ├── components/      # Header, Footer, cards
│   │   ├── utils/           # API client
│   │   ├── styles/          # Global CSS
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env                 # ⚠️ Configure this!
│   └── README.md
│
├── backend/                 # Express backend
│   ├── src/
│   │   ├── routes/         # API routes (5 files)
│   │   ├── models/         # Database models (6 files)
│   │   ├── config/         # Database config
│   │   └── server.js       # Main server file
│   ├── package.json
│   ├── .env                # ⚠️ Configure this!
│   └── README.md
│
├── old_version/            # Archived PHP files
│   ├── admin/
│   ├── auth/
│   ├── config/
│   ├── includes/
│   ├── pages/
│   ├── setup/
│   ├── data/
│   ├── public/
│   └── [20 PHP files]
│
├── README.md
├── CONVERSION_SUMMARY.md
└── COMPLETION_CHECKLIST.md
```

---

## 🎯 Quick Start (TL;DR)

1. **Create Database:**
   ```sql
   CREATE DATABASE fytnew CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   mysql -u root -p fytnew < old_version/fytnew.sql
   ```

2. **Configure Backend:**
   ```bash
   cd backend
   # Edit .env - change DB_PASS to your MySQL password
   npm install
   npm run dev
   ```

3. **Configure Frontend:**
   ```bash
   cd frontend
   # .env already configured (uses localhost:5000)
   npm install
   npm run dev
   ```

4. **Access:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000
   - Database: fytnew (via MySQL)

---

## 📞 Need Help?

**Backend not starting?**
- Check if port 5000 is available
- Verify MySQL is running
- Check database credentials in `.env`

**Frontend not loading?**
- Check if backend is running on port 5000
- Clear browser cache
- Check `.env` VITE_API_URL is correct

**Can't import database?**
- Check `old_version/fytnew.sql` exists
- Verify MySQL username and password
- Try creating empty database first, then importing

**Pages not loading?**
- Frontend must be running (`npm run dev` in frontend folder)
- Backend must be running (`npm run dev` in backend folder)
- Check browser console for errors (F12)

---

**Last Updated:** March 25, 2026
**Status:** Complete & Ready for Development
