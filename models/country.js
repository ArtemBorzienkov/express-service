const db = require('../config/mysql');
const logger = require('../utils/logger');

class Country {
  constructor() {
    this.tableName = 'countries';
  }

  /**
   * Find all countries from the database
   * @returns {Promise<Array>} Array of country objects
   */
  async findAll() {
    try {
      const sql = `SELECT * FROM ${this.tableName}`;
      const countries = await db.query(sql);
      return countries;
    } catch (error) {
      logger.error('Error fetching countries', error.message);
      throw new Error(`Failed to fetch countries: ${error.message}`);
    }
  }
}

const country = new Country();

module.exports = country;
