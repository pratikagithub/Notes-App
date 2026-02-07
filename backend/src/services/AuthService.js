const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

class AuthService {
  constructor(userRepository, config) {
    this.userRepository = userRepository;
    this.config = config;
  }

  async login(email, password) {
    try {
      const user = await this.userRepository.findByEmail(email);
      
      if (!user) {
        return {
          success: false,
          message: 'Invalid credentials'
        };
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      
      if (!isPasswordValid) {
        return {
          success: false,
          message: 'Invalid credentials'
        };
      }

      const token = jwt.sign(
        { 
          id: user.id, 
          email: user.email 
        },
        this.config.getJWTSecret(),
        { expiresIn: '24h' }
      );

      return {
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            username: user.name
          },
          token
        },
        message: 'Login successful'
      };
    } catch (error) {
      console.error('AuthService - Login error:', error);
      return {
        success: false,
        message: 'Internal server error'
      };
    }
  }

  async register(userData) {
    try {
      const existingUser = await this.userRepository.findByEmail(userData.email);
      if (existingUser) {
        return {
          success: false,
          message: 'User already exists'
        };
      }

      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const newUser = {
        email: userData.email,
        name: userData.username,
        password: hashedPassword,
        createdAt: new Date()
      };

      const user = await this.userRepository.create(newUser);
      
      const token = jwt.sign(
        { 
          id: user.id, 
          email: user.email 
        },
        this.config.getJWTSecret(),
        { expiresIn: '24h' }
      );

      return {
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            username: user.name
          },
          token
        },
        message: 'Registration successful'
      };
    } catch (error) {
      console.error('AuthService - Registration error:', error);
      return {
        success: false,
        message: 'Internal server error'
      };
    }
  }

  async verifyToken(token) {
    try {
      const decoded = jwt.verify(token, this.config.getJWTSecret());
      const user = await this.userRepository.findById(decoded.id);
      
      if (!user) {
        return { success: false, message: 'User not found' };
      }

      return {
        success: true,
        data: {
          id: user.id,
          email: user.email,
          username: user.name
        }
      };
    } catch (error) {
      return { success: false, message: 'Invalid token' };
    }
  }
}

module.exports = AuthService;
