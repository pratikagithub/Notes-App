// Single Responsibility Principle: Define auth routes only
// Open/Closed Principle: Can add new auth routes without modification
// Dependency Inversion Principle: Depends on controller abstractions

const express = require('express');
const ValidationMiddleware = require('../middleware/ValidationMiddleware');
const ErrorMiddleware = require('../middleware/ErrorMiddleware');

class AuthRoutes {
  constructor(authController, authMiddleware) {
    this.authController = authController;
    this.authMiddleware = authMiddleware;
    this.router = express.Router();
    this.setupRoutes();
  }

  setupRoutes() {
    // POST /api/auth/register - Register new user
    this.router.post(
      '/register',
      ValidationMiddleware.validateRegister(),
      ErrorMiddleware.asyncHandler(this.authController.register)
    );

    // POST /api/auth/login - Login user
    this.router.post(
      '/login',
      ValidationMiddleware.validateLogin(),
      ErrorMiddleware.asyncHandler(this.authController.login)
    );

    // GET /api/auth/verify - Verify token
    this.router.get(
      '/verify',
      ErrorMiddleware.asyncHandler(this.authMiddleware.authenticate),
      ErrorMiddleware.asyncHandler(this.authController.verifyToken)
    );
  }

  getRouter() {
    return this.router;
  }
}

module.exports = AuthRoutes;
