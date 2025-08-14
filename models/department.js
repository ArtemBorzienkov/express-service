const db = require('../config/mysql');
const logger = require('../utils/logger');

class Department {
  constructor() {
    this.tableName = 'departments';
  }

  /**
   * Find all departments from the database
   * @returns {Promise<Array>} Array of department objects
   */
  async findAll() {
    try {
      const sql = `SELECT * FROM ${this.tableName}`;
      const departments = await db.query(sql);
      return departments;
    } catch (error) {
      logger.error('Error fetching departments', error.message);
      throw new Error(`Failed to fetch departments: ${error.message}`);
    }
  }
}

const department = new Department();

module.exports = department;
