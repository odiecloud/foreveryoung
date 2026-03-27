# Backend Setup Guide

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update database credentials in `.env`

4. Start server:
```bash
npm run dev
```

## Database Schema

The project uses Sequelize ORM to manage the following tables:
- `users` - User accounts
- `regions` - World regions/continents
- `countries` - Countries with region relationships
- `tours` - Tour packages
- `tour_schedules` - Tour departure dates and availability
- `bookings` - User tour bookings

## API Endpoints

See README.md for complete endpoint documentation.

## Environment Variables

```
DB_HOST=localhost          # MySQL host
DB_PORT=3306              # MySQL port
DB_NAME=fytnew            # Database name
DB_USER=root              # Database user
DB_PASS=                  # Database password
PORT=5000                 # API server port
NODE_ENV=development      # Environment
CORS_ORIGIN=http://localhost:3000  # Frontend URL
```
