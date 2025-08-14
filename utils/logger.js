/**
 * Logger utility for handling different types of logs
 * Supports errors, warnings, and info messages with timestamps
 */

class Logger {
  constructor() {
    this.logLevels = {
      ERROR: 'ERROR',
      WARN: 'WARN',
      INFO: 'INFO',
    };
  }

  /**
   * Get current timestamp in a readable format
   * @returns {string} Formatted timestamp
   */
  getTimestamp() {
    const now = new Date();
    return now.toISOString();
  }

  /**
   * Format log message with timestamp and level
   * @param {string} level - Log level (ERROR, WARN, INFO)
   * @param {string} message - Log message
   * @param {Object} [data] - Optional data to include
   * @returns {string} Formatted log message
   */
  formatMessage(level, message, data = null) {
    const timestamp = this.getTimestamp();
    const levelEmoji = this.getLevelEmoji(level);

    let formattedMessage = `${levelEmoji} [${timestamp}] ${level}: ${message}`;

    if (data) {
      if (typeof data === 'object') {
        formattedMessage += `\n${JSON.stringify(data, null, 2)}`;
      } else {
        formattedMessage += ` | Data: ${data}`;
      }
    }

    return formattedMessage;
  }

  /**
   * Get emoji for log level
   * @param {string} level - Log level
   * @returns {string} Emoji for the level
   */
  getLevelEmoji(level) {
    const emojis = {
      [this.logLevels.ERROR]: '❌',
      [this.logLevels.WARN]: '⚠️',
      [this.logLevels.INFO]: 'ℹ️',
    };
    return emojis[level] || '📝';
  }

  /**
   * Log error message
   * @param {string} message - Error message
   * @param {Object|string} [data] - Optional error data or stack trace
   */
  error(message, data = null) {
    const formattedMessage = this.formatMessage(this.logLevels.ERROR, message, data);

    // Log to file if needed (future enhancement)
    this.writeToFile(this.logLevels.ERROR, formattedMessage);
  }

  /**
   * Log warning message
   * @param {string} message - Warning message
   * @param {Object|string} [data] - Optional warning data
   */
  warn(message, data = null) {
    const formattedMessage = this.formatMessage(this.logLevels.WARN, message, data);

    // Log to file if needed (future enhancement)
    this.writeToFile(this.logLevels.WARN, formattedMessage);
  }

  /**
   * Log info message
   * @param {string} message - Info message
   * @param {Object|string} [data] - Optional info data
   */
  info(message, data = null) {
    const formattedMessage = this.formatMessage(this.logLevels.INFO, message, data);

    // Log to file if needed (future enhancement)
    this.writeToFile(this.logLevels.INFO, formattedMessage);
  }

  /**
   * Log database operations
   * @param {string} operation - Database operation (SELECT, INSERT, UPDATE, DELETE)
   * @param {string} table - Table name
   * @param {Object} [data] - Optional operation data
   */
  db(operation, table, data = null) {
    const message = `DB ${operation} on table: ${table}`;
    this.info(message, data);
  }

  /**
   * Log HTTP requests
   * @param {string} method - HTTP method (GET, POST, PUT, DELETE)
   * @param {string} path - Request path
   * @param {number} statusCode - Response status code
   * @param {number} responseTime - Response time in milliseconds
   */
  http(method, path, statusCode, responseTime = null) {
    const message = `${method} ${path} - ${statusCode}`;
    const data = responseTime ? { responseTime: `${responseTime}ms` } : null;

    if (statusCode >= 400) {
      this.error(message, data);
    } else if (statusCode >= 300) {
      this.warn(message, data);
    } else {
      this.info(message, data);
    }
  }

  /**
   * Log server lifecycle events
   * @param {string} event - Server event (start, stop, restart)
   * @param {Object} [data] - Optional event data
   */
  server(event, data = null) {
    const message = `Server ${event}`;
    this.info(message, data);
  }

  /**
   * Write log to file (placeholder for future enhancement)
   * @param {string} _level - Log level
   * @param {string} _message - Formatted message
   */
  writeToFile(_level, _message) {
    // TODO: Implement file logging if needed
    // This could write to daily log files, send to external services, etc.
  }

  /**
   * Get logger instance (singleton pattern)
   * @returns {Logger} Logger instance
   */
  static getInstance() {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }
}

// Export singleton instance
const logger = Logger.getInstance();

module.exports = logger;
