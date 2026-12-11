/**
 * UserService Class (ES6)
 *
 * Why use a class here?
 * A class groups all user-related database operations in one place.
 * Controllers stay thin — they handle HTTP requests/responses,
 * while UserService handles the data logic.
 *
 * This is a simple example of separation of concerns for beginners.
 */

const bcrypt = require('bcrypt');
const User = require('../models/User');

class UserService {
  /**
   * Hash a plain-text password using bcrypt
   */
  async hashPassword(password) {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  /**
   * Create a new user with a hashed password
   */
  async createUser(userData) {
    const hashedPassword = await this.hashPassword(userData.password);
    const user = new User({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: userData.role || 'user'
    });
    return user.save();
  }

  /**
   * Get all users, optionally filtered by search term (name or email)
   */
  async getUsers(search = '') {
    let query = {};

    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
    }

    return User.find(query).select('-password').sort({ createdAt: -1 });
  }

  /**
   * Get a single user by ID (password excluded)
   */
  async getUser(id) {
    return User.findById(id).select('-password');
  }

  /**
   * Find user by email (includes password for login comparison)
   */
  async findByEmail(email) {
    return User.findOne({ email: email.toLowerCase() });
  }

  /**
   * Check if email already exists
   */
  async emailExists(email) {
    const user = await User.findOne({ email: email.toLowerCase() });
    return !!user;
  }

  /**
   * Update a user — only hash password if a new one is provided
   */
  async updateUser(id, data) {
    const updateData = {
      name: data.name,
      email: data.email,
      role: data.role
    };

    if (data.password && data.password.trim() !== '') {
      updateData.password = await this.hashPassword(data.password);
    }

    return User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true })
      .select('-password');
  }

  /**
   * Delete a user by ID
   */
  async deleteUser(id) {
    return User.findByIdAndDelete(id);
  }

  /**
   * Compare plain password with hashed password
   */
  async comparePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = new UserService();
