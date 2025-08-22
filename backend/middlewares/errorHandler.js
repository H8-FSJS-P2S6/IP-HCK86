module.exports = (err, req, res, next) => {
  // Default error shape
  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';

  // Common Sequelize validations
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    status = 400;
    message = err.errors?.map(e => e.message).join(', ') || 'Validation error';
  }
  if (err.name === 'UnauthorizedError' || err.name === 'JsonWebTokenError') {
    status = 401;
    message = 'Invalid token';
  }

  res.status(status).json({ message });
};
