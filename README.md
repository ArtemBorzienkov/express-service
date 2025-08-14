# Express Service

A Node.js/Express server application with MySQL database integration.

## Features

- **Express.js** web framework
- **MySQL** database with connection pooling
- **Employee Management** with filtering capabilities
- **Query Parameters Middleware** for countries, roles, and departments
- **Centralized Logging** system with three levels (error, warn, info)
- **ESLint** code quality and style enforcement

## Project Structure

```
server/
├── config/
│   └── mysql.js          # Database configuration
├── middleware/
│   └── queryParams.js    # Query parameters middleware
├── models/
│   ├── employee.js       # Employee model
│   ├── country.js        # Country model
│   ├── role.js          # Role model
│   └── department.js    # Department model
├── utils/
│   └── logger.js        # Logging utility
├── index.js             # Main server file
├── .eslintrc.js         # ESLint configuration
├── .eslintignore        # ESLint ignore patterns
├── .env.sample          # Environment variables template
└── package.json
```

## Installation

```bash
npm install
```

## Environment Variables

1. **Copy the sample file**: `cp .env.sample .env`
2. **Edit the `.env` file** with your actual database credentials

### Required Environment Variables

```env
# Database Configuration
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=your_database_name
DB_PORT=3306

# Server Configuration
PORT=3000
```

### Optional Environment Variables

```env
# Environment
NODE_ENV=development

# Logging Level
LOG_LEVEL=info
```

**Note**: Never commit your actual `.env` file to version control. The `.env.sample` file serves as a template for other developers.

## Available Scripts

### Development
```bash
npm run dev          # Start server with nodemon (auto-restart on changes)
```

### Production
```bash
npm start           # Start server
```

### Code Quality
```bash
npm run lint        # Run ESLint to check code quality
npm run lint:fix    # Run ESLint and auto-fix issues
```

## API Endpoints

### Employees
- `GET /employees` - Get all employees with optional filtering
  - Query parameters: `countries`, `roles`, `departments`

### Reference Data
- `GET /countries` - Get all countries
- `GET /roles` - Get all roles
- `GET /departments` - Get all departments

## Logging

The application uses a centralized logging system with three levels:

- **Error** (❌): For error messages and exceptions
- **Warning** (⚠️): For warning messages
- **Info** (ℹ️): For informational messages

### Usage Example
```javascript
const logger = require('./utils/logger');

logger.info('Application started');
logger.warn('Database connection slow');
logger.error('Failed to connect', { retryCount: 3 });
```

## Code Style

This project uses ESLint for code quality and style enforcement:

- **Indentation**: 2 spaces
- **Quotes**: Single quotes
- **Semicolons**: Required
- **Trailing commas**: Required in multiline
- **Line endings**: Unix (LF)

## Database Schema

The application expects the following tables:

- `employees` - Employee records
- `countries` - Country reference data
- `roles` - Role reference data  
- `departments` - Department reference data

## Contributing

1. Follow the established code style
2. Run `npm run lint` before committing
3. Use the logger instead of console.log/console.error
4. Add proper error handling for all async operations
5. Copy `.env.sample` to `.env` and configure your environment variables
