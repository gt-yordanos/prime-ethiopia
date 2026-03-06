# Payment API - Backend

Node.js/Express REST API for the Mini Payment Request System with PostgreSQL database.

## Quick Start

### 1. Setup Environment

**For Development:**
```bash
cp .env.example .env
# Edit .env with your actual values:
# DB_NAME=payment_system
# DB_USER=postgres
# DB_PASSWORD=your_password
```

**For Production:**
```bash
cp .env.example .env.production
# Edit .env.production with production values
```

### 2. Run with Docker (Recommended)

**Development Mode:**
```bash
docker compose -f docker-compose.dev.yml up
```
- Uses `.env` file
- Hot reload enabled
- PostgreSQL + Backend running on http://localhost:3000

**Production Mode:**
```bash
docker compose up
```
- Uses `.env.production` file
- Optimized build with Dockerfile
- PostgreSQL + Backend running on http://localhost:3000

**Stop Services:**
```bash
docker compose down
```

### 3. Run Tests

```bash
# Navigate to backend directory
cd backend
```
# Install dependencies locally (one time)
```bash
npm install
```

# Run API tests
```bash
node test-api.js
```

Tests verify all endpoints: merchant registration, payment creation, payment processing, and validation.

## Manual Setup (Without Docker)

### Prerequisites
- Node.js v16+
- PostgreSQL v12+

### Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Create Database**
```bash
createdb -U postgres payment_system
```

3. **Run Migrations**
```bash
npm run migrate
```

4. **Start Server**
```bash
# Development
npm run dev

# Production
npm start
```

## API Documentation

Access Swagger UI at: http://localhost:3000/api-docs

## Key Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/merchants` | Register merchant |
| POST | `/api/payments` | Create payment request |
| GET | `/api/payments/:id` | Get payment status |
| POST | `/api/payments/:id/process` | Process payment |
| GET | `/api/merchants/:id/payments` | List merchant payments |

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DB_HOST` | Database host (use `postgres` for Docker) | `localhost` or `postgres` |
| `DB_PORT` | Database port | `5432` |
| `DB_NAME` | Database name | `payment_system` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | `your_password` |
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` or `production` |

## Project Structure

```
backend/
├── config/          # Database configuration
├── controllers/     # Business logic
├── middleware/      # Validation & error handling
├── migrations/      # Database migrations
├── models/          # Sequelize models
├── routes/          # API routes
├── swagger/         # API documentation
├── docker-compose.dev.yml   # Development Docker setup
├── docker-compose.yml       # Production Docker setup
├── Dockerfile              # Production build
├── test-api.js            # API test suite
└── server.js              # Entry point
```

## Troubleshooting

**Database connection failed:**
- Check `.env` file exists with correct credentials
- For Docker: ensure `DB_HOST=postgres`
- For local: ensure `DB_HOST=localhost` and PostgreSQL is running

**Port already in use:**
- Change `PORT` in `.env` file
- Or stop the process using port 3000

**Tests failing:**
- Ensure server is running first
- Check PORT in `.env` matches test expectations
