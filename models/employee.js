const db = require('../config/mysql');
const logger = require('../utils/logger');

class Employee {
  constructor() {
    this.tableName = 'employees';
  }

  /**
   * Find all employees from the database
   * @returns {Promise<Array>} Array of employee objects
   */
  async findAll(countries, roles, departments) {
    try {
      let sql = `SELECT * FROM ${this.tableName}`;
      if (countries || roles || departments) {
        sql += ' WHERE ';
      }
      if (countries) {
        sql += `country_id IN (${countries.join(',')}) ${roles || departments ? 'AND ' : ''}`;
      }
      if (roles) {
        sql += `role_id IN (${roles.join(',')}) ${departments ? 'AND ' : ''}`;
      }
      if (departments) {
        sql += `department_id IN (${departments.join(',')})`;
      }
      sql += ' LIMIT 100';

      const employees = await db.query(sql);
      return employees;
    } catch (error) {
      logger.error('Error fetching employees', error.message);
      throw new Error(`Failed to fetch employees: ${error.message}`);
    }
  }
}

const employee = new Employee();

module.exports = employee;
