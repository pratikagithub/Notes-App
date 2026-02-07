class ErrorMiddleware {
  /**
   * Global error handler middleware
   */
  static handle(err, req, res, next) {
    console.error('Error occurred:', {
      message: err.message,
      stack: err.stack,
      url: req.url,
      method: req.method,
      body: req.body,
      params: req.params,
      query: req.query
    });

    // Default error response
    let statusCode = 500;
    let message = 'Internal server error';

    // Handle specific error types
    if (err.name === 'ValidationError') {
      statusCode = 400;
      message = 'Validation failed';
    } else if (err.name === 'UnauthorizedError') {
      statusCode = 401;
      message = 'Unauthorized';
    } else if (err.name === 'ForbiddenError') {
      statusCode = 403;
      message = 'Forbidden';
    } else if (err.name === 'NotFoundError') {
      statusCode = 404;
      message = 'Resource not found';
    } else if (err.statusCode) {
      statusCode = err.statusCode;
      message = err.message;
    }

    res.status(statusCode).json({
      success: false,
      message,
      ...(process.env.NODE_ENV === 'development' && {
        stack: err.stack
      })
    });
  }

  /**
   * 404 handler middleware
   */
  static notFound(req, res) {
    res.status(404).json({
      success: false,
      message: `Route ${req.method} ${req.url} not found`
    });
  }

  /**
   * Validation error handler
   */
  static validation(errors) {
    return (req, res, next) => {
      if (errors && errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.map(error => ({
            field: error.param,
            message: error.msg,
            value: error.value
          }))
        });
      }
      next();
    };
  }

  /**
   * Async error wrapper
   * Catches async errors and passes them to error handler
   */
  static asyncHandler(fn) {
    return (req, res, next) => {
      Promise.resolve(fn(req, res, next)).catch(next);
    };
  }
}

module.exports = ErrorMiddleware;
