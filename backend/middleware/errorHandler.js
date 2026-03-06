const errorHandler = (err, req, res, next) => {
  // Log error for debugging
  console.error('Error occurred:', {
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  // Sequelize validation errors
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.errors.map(e => ({
        field: e.path,
        message: e.message
      }))
    });
  }

  // Sequelize unique constraint errors
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      error: 'Duplicate entry',
      details: err.errors.map(e => ({
        field: e.path,
        message: `${e.path} must be unique`
      }))
    });
  }

  // Sequelize foreign key constraint errors
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      error: 'Invalid reference',
      details: [{
        field: err.fields ? err.fields[0] : 'reference',
        message: 'Referenced entity does not exist'
      }]
    });
  }

  // Sequelize database connection errors
  if (err.name === 'SequelizeConnectionError' || err.name === 'SequelizeConnectionRefusedError') {
    return res.status(500).json({
      error: 'Database connection error',
      details: [{
        message: 'Unable to connect to database'
      }]
    });
  }

  // Custom 404 errors
  if (err.status === 404 || err.statusCode === 404) {
    return res.status(404).json({
      error: err.message || 'Resource not found',
      details: []
    });
  }

  // Custom 400 errors
  if (err.status === 400 || err.statusCode === 400) {
    return res.status(400).json({
      error: err.message || 'Bad request',
      details: err.details || []
    });
  }

  // Default server error
  // Don't expose sensitive system information in production
  const errorMessage = process.env.NODE_ENV === 'production' 
    ? 'Internal server error' 
    : err.message || 'Internal server error';

  res.status(err.status || err.statusCode || 500).json({
    error: errorMessage,
    details: []
  });
};

module.exports = errorHandler;
