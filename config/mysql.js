const mysql = require('mysql2/promise');
const logger = require('../utils/logger');

class DatabaseConnection {
  constructor() {
    this.connection = null;
    this.pool = null;
    this.isConnected = false;
  }

  // Singleton instance
  static getInstance() {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  // Initialize database connection
  async connect() {
    try {
      if (this.isConnected && this.pool) {
        return this.pool;
      }

      // Create connection pool
      this.pool = mysql.createPool({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: process.env.DB_PORT,
      });

      // Test the connection
      const testConnection = await this.pool.getConnection();
      await testConnection.ping();
      testConnection.release();

      this.isConnected = true;
      logger.info('Database connected successfully');

      return this.pool;
    } catch (error) {
      logger.error('Database connection failed', error.message);
      this.isConnected = false;
      throw error;
    }
  }

  // Get connection from pool
  async getConnection() {
    if (!this.isConnected) {
      await this.connect();
    }
    return await this.pool.getConnection();
  }

  // Execute a single query
  async query(sql, params = []) {
    try {
      if (!this.isConnected) {
        await this.connect();
      }

      const [rows] = await this.pool.execute(sql, params);
      return rows;
    } catch (error) {
      logger.error('Query execution failed', error.message);
      throw error;
    }
  }

  // Execute a query and return the first row
  async queryOne(sql, params = []) {
    const rows = await this.query(sql, params);
    return rows[0] || null;
  }

  // Execute a query and return the count
  async queryCount(sql, params = []) {
    const rows = await this.query(sql, params);
    return rows[0] ? Object.values(rows[0])[0] : 0;
  }

  // Close all connections
  async close() {
    try {
      if (this.pool) {
        await this.pool.end();
        this.isConnected = false;
        logger.info('Database connections closed');
      }
    } catch (error) {
      logger.error('Error closing database connections', error.message);
    }
  }

  // Health check
  async healthCheck() {
    try {
      if (!this.isConnected) {
        return { status: 'disconnected', message: 'Database not connected' };
      }

      const connection = await this.getConnection();
      await connection.ping();
      connection.release();

      return { status: 'healthy', message: 'Database connection is working' };
    } catch (error) {
      return { status: 'unhealthy', message: error.message };
    }
  }
}

// Export singleton instance
const db = DatabaseConnection.getInstance();

// Graceful shutdown
process.on('SIGINT', async () => {
  logger.info('Shutting down gracefully...');
  await db.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  logger.info('Shutting down gracefully...');
  await db.close();
  process.exit(0);
});

module.exports = db;
