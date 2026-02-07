const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthService {
  constructor(userRepository, config) {
    this.userRepository = userRepository;
    this.config = config;
  }

  async login(email, password) {
    if (!email || !password) {
      return { success: false, message: 'Email and password are required' };
    }

    try {
      const user = await this.userRepository.findByEmail(email);
      if (!user) {
        return { success: false, message: 'Invalid credentials' };
      }

      const isValidPassword = await this.verifyPassword(password, user.password);
      if (!isValidPassword) {
        return { success: false, message: 'Invalid credentials' };
      }

      const token = this.generateToken(user);
      return {
        success: true,
        token,
        user: { id: user.id, email: user.email, name: user.name }
      };
    } catch (error) {
      console.error('AuthService error:', error);
      return { success: false, message: 'Authentication failed' };
    }
  }

  async verifyToken(token) {
    try {
      const decoded = jwt.verify(token, this.config.getJWTSecret());
      return { success: true, user: decoded };
    } catch (error) {
      return { success: false, message: 'Invalid token' };
    }
  }

  generateToken(user) {
    return jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      this.config.getJWTSecret(),
      { expiresIn: this.config.getJWTExpiresIn() }
    );
  }

  async verifyPassword(password, hash) {
    return await bcrypt.compare(password, hash);
  }

  async hashPassword(password) {
    return await bcrypt.hash(password, 10);
  }

  async register(userData) {
    const { email, password, name } = userData;

    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      return { success: false, message: 'User already exists' };
    }

    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters' };
    }

    try {
      const hashedPassword = await this.hashPassword(password);
      const newUser = await this.userRepository.create({
        email,
        password: hashedPassword,
        name
      });

      const token = this.generateToken(newUser);
      return {
        success: true,
        token,
        user: { id: newUser.id, email: newUser.email, name: newUser.name }
      };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'Registration failed' };
    }
  }
}

module.exports = AuthService;
