class UserRepository {
  constructor(User) {
    this.User = User;
  }

  async create(userData) {
    const user = new this.User(userData);
    return await user.save();
  }

  async findById(id) {
    return await this.User.findById(id);
  }

  async findByEmail(email) {
    return await this.User.findOne({ email });
  }

  async findAll(options = {}) {
    const { page = 1, limit = 10 } = options;
    const skip = (page - 1) * limit;
    
    return await this.User.find()
      .skip(skip)
      .limit(limit)
      .select('-password');
  }

  async update(id, updateData) {
    return await this.User.findByIdAndUpdate(id, updateData, { 
      new: true, 
      runValidators: true 
    });
  }

  async delete(id) {
    return await this.User.findByIdAndDelete(id);
  }
}

module.exports = UserRepository;