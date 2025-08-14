require('dotenv').config();
const express = require('express');
const db = require('./config/mysql');
const employee = require('./models/employee');
const country = require('./models/country');
const role = require('./models/role');
const department = require('./models/department');
const { queryParamsMiddleware } = require('./middleware/queryParams');
const logger = require('./utils/logger');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test endpoint at root path with query parameters middleware
app.get('/employees', queryParamsMiddleware, async (req, res) => {
  try {
    // Access processed query options
    const { countries, roles, departments } = req.queryOptions;

    logger.info('Query options received', req.queryOptions);

    const employees = await employee.findAll(countries, roles, departments);
    res.json({ employees });
  } catch (error) {
    logger.error('Error in employees endpoint', error.message);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message,
    });
  }
});

app.get('/countries', async (req, res) => {
  const countries = await country.findAll();
  res.json({ countries });
});

app.get('/roles', async (req, res) => {
  const roles = await role.findAll();
  res.json({ roles });
});

app.get('/departments', async (req, res) => {
  const departments = await department.findAll();
  res.json({ departments });
});

// Initialize database connection and start server
async function startServer() {
  try {
    // Initialize database connection
    await db.connect();

    // Start server
    const server = app.listen(PORT, () => {
      logger.server('started', { port: PORT });
      logger.info('Database connected successfully');
    });

    // Graceful shutdown handling
    const gracefulShutdown = async (signal) => {
      logger.server('shutdown', { signal });

      // Close server
      server.close(async () => {
        logger.info('HTTP server closed');

        // Close database connections
        await db.close();
        logger.info('Database connections closed');

        logger.info('Graceful shutdown completed');
        process.exit(0);
      });

      // Force close after 10 seconds
      setTimeout(() => {
        logger.error(
          'Could not close connections in time, forcefully shutting down',
        );
        process.exit(1);
      }, 10000);
    };

    // Handle shutdown signals
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  } catch (error) {
    logger.error('Failed to start server', error.message);
    process.exit(1);
  }
}

// Start the server
startServer();
