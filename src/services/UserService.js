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
    // need password field to compare because schema has select: false
    const user = await this.userRepository.findByEmail(email, true);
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
    let userObj;
    if (user && typeof user.toObject === 'function') {
      userObj = user.toObject();
    } else {
      userObj = Object.assign({}, user);
    }
    if (userObj.password) delete userObj.password;
    return userObj;
  }
}

module.exports = UserService;