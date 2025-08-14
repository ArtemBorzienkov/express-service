const db = require('../config/mysql');
const logger = require('../utils/logger');

class Role {
  constructor() {
    this.tableName = 'roles';
  }

  /**
   * Find all roles from the database
   * @returns {Promise<Array>} Array of role objects
   */
  async findAll() {
    try {
      const sql = `SELECT * FROM ${this.tableName}`;
      const roles = await db.query(sql);
      return roles;
    } catch (error) {
      logger.error('Error fetching roles', error.message);
      throw new Error(`Failed to fetch roles: ${error.message}`);
    }
  }
}

const role = new Role();

module.exports = role;
