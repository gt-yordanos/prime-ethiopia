# Payment API - Backend

A Node.js/Express REST API for the Mini Payment Request System. This backend enables merchants to create payment requests and customers to complete payments using simulated Ethiopian payment providers (Telebirr or Bank).

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Sequelize
- **Database**: PostgreSQL
- **Validation**: express-validator
- **Documentation**: Swagger/OpenAPI

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Environment Configuration

Create a `.env` file in the backend directory with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=payment_system
DB_USER=postgres
DB_PASSWORD=postgres

# Server Configuration
PORT=3000
NODE_ENV=development
```

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `DB_HOST` | PostgreSQL host address | localhost | Yes |
| `DB_PORT` | PostgreSQL port | 5432 | Yes |
| `DB_NAME` | Database name | payment_system | Yes |
| `DB_USER` | Database user | postgres | Yes |
| `DB_PASSWORD` | Database password | - | Yes |
| `PORT` | Server port | 3000 | No |
| `NODE_ENV` | Environment (development/production) | development | No |

## Database Setup

### 1. Create Database

First, create the PostgreSQL database:

```bash
# Using psql
psql -U postgres
CREATE DATABASE payment_system;
\q

# Or using createdb command
createdb -U postgres payment_system
```

### 2. Run Migrations

Run Sequelize migrations to create the database schema:

```bash
npm run migrate
```

This will create two tables:
- `merchants` - Stores merchant business information
- `payments` - Stores payment requests with status tracking

### Database Schema

**merchants table:**
- `id` (INTEGER, Primary Key, Auto-increment)
- `name` (STRING, Not Null) - Merchant business name
- `tin` (STRING, Not Null) - Tax Identification Number
- `createdAt` (TIMESTAMP) - Record creation timestamp

**payments table:**
- `id` (INTEGER, Primary Key, Auto-increment)
- `merchantId` (INTEGER, Foreign Key → merchants.id)
- `amount` (DECIMAL(10,2), Not Null) - Payment amount
- `currency` (STRING(3), Not Null) - ISO currency code (e.g., "ETB")
- `status` (ENUM: 'PENDING', 'SUCCESS', 'FAILED') - Payment status
- `description` (TEXT, Not Null) - Payment description
- `createdAt` (TIMESTAMP) - Record creation timestamp

### Migration Commands

```bash
# Run all pending migrations
npm run migrate

# Undo last migration
npm run migrate:undo

# Run database seeders (if available)
npm run seed
```

## Installation

Install all dependencies:

```bash
npm install
```

## Running the Server

### Development Mode

Start the server with auto-reload on file changes:

```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

### Production Mode

Start the server in production:

```bash
npm start
```

## Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `start` | `node server.js` | Start the server in production mode |
| `dev` | `nodemon server.js` | Start the server with auto-reload for development |
| `migrate` | `sequelize-cli db:migrate` | Run database migrations |
| `migrate:undo` | `sequelize-cli db:migrate:undo` | Rollback last migration |
| `seed` | `sequelize-cli db:seed:all` | Run database seeders |

## API Documentation

Once the server is running, access the interactive Swagger API documentation at:

```
http://localhost:3000/api-docs
```

The Swagger UI provides:
- Complete API endpoint documentation
- Request/response schemas
- Interactive API testing
- Example requests and responses

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/merchants` | Register a new merchant |
| GET | `/api/merchants/:merchantId/payments` | Get all payments for a merchant |
| POST | `/api/payments` | Create a new payment request |
| GET | `/api/payments/:id` | Get payment status and details |
| POST | `/api/payments/:id/process` | Process a payment (simulate payment) |

### Example Requests

#### 1. Register Merchant
```bash
curl -X POST http://localhost:3000/api/merchants \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Abebe Coffee Shop",
    "tin": "1234567890"
  }'
```

#### 2. Create Payment Request
```bash
curl -X POST http://localhost:3000/api/payments \
  -H "Content-Type: application/json" \
  -d '{
    "merchantId": 1,
    "amount": 500.00,
    "currency": "ETB",
    "description": "Coffee beans purchase"
  }'
```

#### 3. Get Payment Status
```bash
curl http://localhost:3000/api/payments/1
```

#### 4. Process Payment
```bash
curl -X POST http://localhost:3000/api/payments/1/process \
  -H "Content-Type: application/json" \
  -d '{
    "paymentMethod": "telebirr",
    "phoneNumber": "+251911234567"
  }'
```

## Project Structure

```
backend/
├── config/
│   └── database.js          # Sequelize database configuration
├── controllers/
│   ├── merchantController.js # Merchant business logic
│   └── paymentController.js  # Payment business logic
├── middleware/
│   ├── errorHandler.js      # Centralized error handling
│   └── validator.js         # Input validation rules
├── migrations/
│   ├── 001-create-merchants.js
│   └── 002-create-payments.js
├── models/
│   ├── index.js             # Sequelize initialization & associations
│   ├── Merchant.js          # Merchant model
│   └── Payment.js           # Payment model
├── routes/
│   ├── merchantRoutes.js    # Merchant API routes
│   └── paymentRoutes.js     # Payment API routes
├── swagger/
│   └── swagger.json         # OpenAPI specification
├── .env.example             # Environment variables template
├── .sequelizerc             # Sequelize CLI configuration
├── package.json
├── README.md
└── server.js                # Application entry point
```

## Error Handling

The API uses consistent error response formats:

### Validation Error (400)
```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "amount",
      "message": "Amount must be positive"
    }
  ]
}
```

### Not Found Error (404)
```json
{
  "error": "Payment not found"
}
```

### Server Error (500)
```json
{
  "error": "Internal server error"
}
```

## Development Workflow

1. **Setup Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Setup Database**
   ```bash
   createdb payment_system
   npm run migrate
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Test API**
   - Visit http://localhost:3000/api-docs for Swagger UI
   - Use curl, Postman, or any HTTP client to test endpoints

## Troubleshooting

### Database Connection Issues

**Problem**: `ECONNREFUSED` or connection timeout errors

**Solution**:
- Verify PostgreSQL is running: `pg_isready`
- Check database credentials in `.env`
- Ensure database exists: `psql -U postgres -l`
- Verify firewall settings allow connections to PostgreSQL port

### Migration Errors

**Problem**: Migration fails with "relation already exists"

**Solution**:
```bash
# Undo all migrations
npm run migrate:undo:all

# Re-run migrations
npm run migrate
```

### Port Already in Use

**Problem**: `EADDRINUSE` error when starting server

**Solution**:
- Change `PORT` in `.env` to a different port
- Or kill the process using port 3000:
  ```bash
  # Find process
  lsof -i :3000
  
  # Kill process
  kill -9 <PID>
  ```

## Testing

The API can be tested using:
- Swagger UI at `/api-docs`
- curl commands (see examples above)
- Postman or similar API clients
- Automated tests (to be implemented)

## Security Considerations

- All inputs are validated using express-validator
- Sequelize parameterized queries prevent SQL injection
- CORS is configured (update for production origins)
- Environment variables keep sensitive data secure
- Error messages don't expose sensitive system information

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in `.env`
2. Use a process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name payment-api
   ```
3. Configure PostgreSQL with production credentials
4. Set up reverse proxy (nginx) for HTTPS
5. Configure CORS for your frontend domain
6. Enable database connection pooling (already configured)
7. Set up monitoring and logging

## License

ISC
