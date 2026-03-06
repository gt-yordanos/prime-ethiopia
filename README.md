# Mini Payment Request System

A Simulation of payment request system enabling Ethiopian merchants to create payment requests and customers to complete payments through simulated payment providers (Telebirr and Bank Transfer).

## Architecture

**Backend**: Node.js REST API with Express, Sequelize ORM, and PostgreSQL  
**Frontend**: Two React applications built with Vite  
**Documentation**: Interactive Swagger/OpenAPI specification

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- PostgreSQL 12+ (or Docker)
- Git

### 1. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

**Option A: Docker (Recommended)**

Copy environment file:
```bash
cp .env.example .env
```

Edit `.env` with your configuration (DB credentials, PORT, etc.)

Development mode (uses `.env`, includes hot reload):
```bash
docker compose -f docker-compose.dev.yml up
```

Production mode (uses `.env.production`, optimized build):
```bash
docker compose up
```

**Option B: Manual Setup**

Install dependencies:
```bash
npm install
```

Configure environment:
```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials and PORT

Create database:
```bash
createdb -U postgres payment_system
```

Run migrations:
```bash
npm run migrate
```

Start server (development with hot reload):
```bash
npm run dev
```

Or start in production mode:
```bash
npm start
```

The backend API will be available at `http://localhost:3000` (or your configured PORT).  
API documentation: `http://localhost:3000/api-docs`

### 2. Frontend Configuration

**Important**: Before running either frontend, update the Vite proxy configuration to match your backend PORT.

Edit `vite.config.js` in both frontend applications:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',  // Update to match backend PORT from .env
      changeOrigin: true,
    },
  },
}
```

### 3. Merchant Dashboard

```bash
cd frontend/merchant-dashboard
```

```bash
npm install
```

```bash
npm run dev
```

Access at: `http://localhost:5173`

### 4. Payment Page

```bash
cd frontend/payment-page
```

```bash
npm install
```

```bash
npm run dev
```

Access at: `http://localhost:5174`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/merchants` | Register a new merchant |
| POST | `/api/payments` | Create a payment request |
| GET | `/api/payments/:id` | Retrieve payment status |
| POST | `/api/payments/:id/process` | Process a payment |
| GET | `/api/merchants/:id/payments` | List merchant's payments |

## Testing

```bash
cd backend
node test-api.js
```

Validates all API endpoints including merchant registration, payment creation, processing, and error handling.

## Project Structure

```
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Validation & error handling
│   ├── models/          # Sequelize models
│   ├── routes/          # API routes
│   └── migrations/      # Database migrations
├── frontend/
│   ├── merchant-dashboard/    # Merchant interface
│   └── payment-page/          # Customer payment interface
└── README.md
```

## Environment Variables

Configure in `backend/.env`:

- `DB_HOST` - Database host (use `postgres` for Docker, `localhost` for manual)
- `DB_PORT` - Database port (default: 5432)
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `PORT` - Backend server port (default: 3000)
- `NODE_ENV` - Environment (`development` or `production`)

## License

Created as part of a software development challenge.
