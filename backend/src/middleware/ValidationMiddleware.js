
const { body, param, query, validationResult } = require('express-validator');

class ValidationMiddleware {
  /**
   * Check validation results and return errors if any
   */
  static checkValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map(error => ({
          field: error.param,
          message: error.msg,
          value: error.value
        }))
      });
    }
    next();
  }

  /**
   * User registration validation rules
   */
  static validateRegister() {
    return [
      body('name')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Name must be between 2 and 50 characters'),
      
      body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email address'),
      
      body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),
      
      ValidationMiddleware.checkValidation
    ];
  }

  /**
   * User login validation rules
   */
  static validateLogin() {
    return [
      body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email address'),
      
      body('password')
        .notEmpty()
        .withMessage('Password is required'),
      
      ValidationMiddleware.checkValidation
    ];
  }

  /**
   * Note creation validation rules
   */
  static validateCreateNote() {
    return [
      body('title')
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('Title must be between 1 and 255 characters'),
      
      body('content')
        .trim()
        .isLength({ min: 1, max: 10000 })
        .withMessage('Content must be between 1 and 10,000 characters'),
      
      ValidationMiddleware.checkValidation
    ];
  }

  /**
   * Note update validation rules
   */
  static validateUpdateNote() {
    return [
      param('id')
        .isInt({ min: 1 })
        .withMessage('Note ID must be a positive integer'),
      
      body('title')
        .optional()
        .trim()
        .isLength({ min: 1, max: 255 })
        .withMessage('Title must be between 1 and 255 characters'),
      
      body('content')
        .optional()
        .trim()
        .isLength({ min: 1, max: 10000 })
        .withMessage('Content must be between 1 and 10,000 characters'),
      
      ValidationMiddleware.checkValidation
    ];
  }

  /**
   * Note ID parameter validation
   */
  static validateNoteId() {
    return [
      param('id')
        .isInt({ min: 1 })
        .withMessage('Note ID must be a positive integer'),
      
      ValidationMiddleware.checkValidation
    ];
  }

  /**
   * Search query validation
   */
  static validateSearch() {
    return [
      query('q')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Search query must be between 2 and 100 characters'),
      
      ValidationMiddleware.checkValidation
    ];
  }
}

module.exports = ValidationMiddleware;
