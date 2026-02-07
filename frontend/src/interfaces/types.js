// Type definitions using JSDoc for JavaScript projects
// Following Single Responsibility Principle: Each type has one clear purpose

/**
 * @typedef {Object} Note
 * @property {string} id - Unique identifier
 * @property {string} title - Note title
 * @property {string} content - Note content
 * @property {string} createdBy - User ID who created the note
 * @property {string} createdByName - Name of the user who created the note
 * @property {string} createdAt - Creation timestamp
 * @property {string} updatedAt - Last update timestamp
 */

/**
 * @typedef {Object} User
 * @property {string} id - Unique identifier
 * @property {string} name - User's display name
 * @property {string} email - User's email address
 */

/**
 * @typedef {Object} OnlineUser
 * @property {string} id - User ID
 * @property {string} name - User's display name
 * @property {string} [socketId] - Socket connection ID
 */

/**
 * @typedef {Object} AuthCredentials
 * @property {string} email - User's email
 * @property {string} password - User's password
 */

/**
 * @typedef {Object} AuthResponse
 * @property {boolean} success - Whether authentication was successful
 * @property {string} [token] - JWT token if successful
 * @property {User} [user] - User data if successful
 * @property {string} [message] - Error message if failed
 */

/**
 * @typedef {Object} NoteUpdate
 * @property {string} [title] - Updated title
 * @property {string} [content] - Updated content
 */
