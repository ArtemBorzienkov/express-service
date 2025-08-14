const logger = require('../utils/logger');

/**
 * Middleware for collecting and processing query parameters
 * Provides query parameter handling for countries, roles, and departments
 */

const queryParamsMiddleware = (req, res, next) => {
  try {
    // Extract only the 3 specific query parameters
    const {
      countries,
      roles,
      departments,
      ...otherParams
    } = req.query;

    // Process countries parameter (expecting comma-separated string or array)
    let countriesArray = null;
    if (countries) {
      if (typeof countries === 'string') {
        countriesArray = countries.split(',').map(c => c.trim()).filter(c => c.length > 0);
      } else if (Array.isArray(countries)) {
        countriesArray = countries.map(c => String(c).trim()).filter(c => c.length > 0);
      }
    }

    // Process roles parameter (expecting comma-separated string or array)
    let rolesArray = null;
    if (roles) {
      if (typeof roles === 'string') {
        rolesArray = roles.split(',').map(r => r.trim()).filter(r => r.length > 0);
      } else if (Array.isArray(roles)) {
        rolesArray = roles.map(r => String(r).trim()).filter(r => r.length > 0);
      }
    }

    // Process departments parameter (expecting comma-separated string or array)
    let departmentsArray = null;
    if (departments) {
      if (typeof departments === 'string') {
        departmentsArray = departments.split(',').map(d => d.trim()).filter(d => d.length > 0);
      } else if (Array.isArray(departments)) {
        departmentsArray = departments.map(d => String(d).trim()).filter(d => d.length > 0);
      }
    }

    // Build query options object with only the 3 parameters
    const queryOptions = {
      countries: countriesArray,
      roles: rolesArray,
      departments: departmentsArray,
      ...otherParams,
    };

    // Attach processed query options to request object
    req.queryOptions = queryOptions;
    req.originalQuery = req.query;

    // Add helper methods to request object
    req.getQueryOption = (key) => req.queryOptions[key];
    req.hasCountries = () => !!req.queryOptions.countries && req.queryOptions.countries.length > 0;
    req.hasRoles = () => !!req.queryOptions.roles && req.queryOptions.roles.length > 0;
    req.hasDepartments = () => !!req.queryOptions.departments && req.queryOptions.departments.length > 0;

    next();
  } catch (error) {
    logger.error('Query parameters middleware error', error.message);
    return res.status(400).json({
      error: 'Invalid query parameters',
      message: error.message,
    });
  }
};

module.exports = {
  queryParamsMiddleware,
};
