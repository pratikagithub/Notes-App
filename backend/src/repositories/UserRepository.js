// Single Responsibility Principle: User data access only
// Interface Segregation Principle: Focused on user operations
// Dependency Inversion Principle: Abstract repository pattern

/**
 * @typedef {Object} User
 * @property {number} id - User ID
 * @property {string} email - User email
 * @property {string} password - Hashed password
 * @property {string} name - User display name
 */

class UserRepository {
  constructor() {
    // In-memory storage (in production, this would be a database connection)
    // Test password for all users: "123456"
    this.users = [
      { 
        id: 1, 
        email: 'john@example.com', 
        password: '$2a$10$/umgc/KCbUFPX7ScJIk/..2Audkhm2scJwLwwVBOjmmXwSxk.zS82', // 123456
        name: 'John Doe' 
      },
      { 
        id: 2, 
        email: 'jane@example.com', 
        password: '$2a$10$/umgc/KCbUFPX7ScJIk/..2Audkhm2scJwLwwVBOjmmXwSxk.zS82', // 123456
        name: 'Jane Smith' 
      },
      { 
        id: 3, 
        email: 'bob@example.com', 
        password: '$2a$10$/umgc/KCbUFPX7ScJIk/..2Audkhm2scJwLwwVBOjmmXwSxk.zS82', // 123456
        name: 'Bob Wilson' 
      }
    ];
  }

  /**
   * Find user by email
   * @param {string} email - User email
   * @returns {User|null} User object or null if not found
   */
  async findByEmail(email) {
    return this.users.find(user => user.email === email) || null;
  }

  /**
   * Find user by ID
   * @param {number} id - User ID
   * @returns {User|null} User object or null if not found
   */
  async findById(id) {
    return this.users.find(user => user.id === id) || null;
  }

  /**
   * Get all users
   * @returns {User[]} Array of all users
   */
  async findAll() {
    return [...this.users];
  }

  /**
   * Create a new user
   * @param {Object} userData - User data
   * @returns {User} Created user
   */
  async create(userData) {
    const newUser = {
      id: Date.now(), // Simple ID generation
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    this.users.push(newUser);
    return newUser;
  }

  /**
   * Update user
   * @param {number} id - User ID
   * @param {Object} updates - Update data
   * @returns {User|null} Updated user or null if not found
   */
  async update(id, updates) {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    return this.users[userIndex];
  }

  /**
   * Delete user
   * @param {number} id - User ID
   * @returns {boolean} True if deleted, false if not found
   */
  async delete(id) {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return false;

    this.users.splice(userIndex, 1);
    return true;
  }
}

module.exports = UserRepository;
