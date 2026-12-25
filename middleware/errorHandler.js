const { ValidationError } = require('yup');

module.exports.validationErrorHandler = (err, _req, res, next) => {
  next(err);
};

module.exports.errorHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    return;
  }

  const status = err.status || 500;
  const message = err.message || 'Server Error';

  res.status(status).send({ message });
};
