const jwt = require('jsonwebtoken');

class UserService {
  constructor(userRepository, config) {
    this.userRepository = userRepository;
    this.config = config;
  }

  async createUser(userData) {
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    const user = await this.userRepository.create(userData);
    const token = this.generateToken(user._id);
    
    return {
      user: this.sanitizeUser(user),
      token
    };
  }

  async authenticateUser(email, password) {
    const user = await this.userRepository.findByEmail(email);
    if (!user || !(await user.comparePassword(password))) {
      throw new Error('Invalid credentials');
    }

    const token = this.generateToken(user._id);
    return {
      user: this.sanitizeUser(user),
      token
    };
  }

  async getUserById(id) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    return this.sanitizeUser(user);
  }

  async getAllUsers(options) {
    return await this.userRepository.findAll(options);
  }

  generateToken(userId) {
    return jwt.sign({ userId }, this.config.jwtSecret, { expiresIn: '7d' });
  }

  sanitizeUser(user) {
    const userObj = user.toObject();
    delete userObj.password;
    return userObj;
  }
}

module.exports = UserService;