# Mini Payment Request System

A full-stack payment request system designed for Ethiopian merchants to create payment requests and customers to complete payments through simulated payment providers (Telebirr or Bank).

## Overview

This system demonstrates production-grade development practices including RESTful API design, database persistence with Sequelize ORM, comprehensive API documentation, and clean architecture.

## System Components

### 1. Payment API (Backend)
- **Technology**: Node.js, Express.js, Sequelize ORM, PostgreSQL
- **Features**:
  - Merchant registration with business details
  - Payment request creation and management
  - Payment processing simulation
  - Payment status tracking
  - Comprehensive API documentation with Swagger/OpenAPI

### 2. Merchant Dashboard (Frontend)
- **Technology**: React, Vite, Axios
- **Features**:
  - Create payment requests
  - View payment history
  - Monitor payment status

### 3. Payment Page (Frontend)
- **Technology**: React, Vite, Axios
- **Features**:
  - View payment request details
  - Complete payments using simulated providers
  - Real-time payment status updates

## Project Structure

```
mini-payment-system/
├── backend/                    # Payment API (Node.js/Express)
├── frontend/
│   ├── merchant-dashboard/    # Merchant web interface (React)
│   └── payment-page/          # Customer payment interface (React)
├── .gitignore
└── README.md
```

## Key Features

- **Merchant Registration**: Register businesses with name and TIN
- **Payment Requests**: Create payment requests with amount, currency, and description
- **Payment Processing**: Simulate payment processing with random success/failure outcomes
- **Status Tracking**: Track payment status (PENDING, SUCCESS, FAILED)
- **API Documentation**: Interactive Swagger/OpenAPI documentation
- **Database Persistence**: Reliable data storage with PostgreSQL and Sequelize ORM
- **Input Validation**: Robust validation and error handling
- **Clean Architecture**: Separation of concerns with controllers, models, and routes

## Technology Stack

**Backend:**
- Node.js (Runtime)
- Express.js (Web framework)
- Sequelize (ORM)
- PostgreSQL (Database)
- Swagger/OpenAPI (API documentation)
- express-validator (Input validation)

**Frontend:**
- React (UI framework)
- Axios (HTTP client)
- Vite (Build tool)

## Getting Started

Detailed setup instructions for each component can be found in their respective directories:
- [Backend Setup](./backend/README.md)
- [Merchant Dashboard Setup](./frontend/merchant-dashboard/README.md)
- [Payment Page Setup](./frontend/payment-page/README.md)

## Development

This project is structured for incremental development with clear separation between backend and frontend components. Each component can be developed and tested independently.

## License

This project is created as part of a software development challenge.
