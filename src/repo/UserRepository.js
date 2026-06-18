class UserRepository {
  constructor(User) {
    this.User = User;
  }

  async create(userData) {
    const user = new this.User(userData);
    // ensure userId is set on the document (mongoose assigns _id at construction)
    if (!user.userId) {
      user.userId = user._id;
    }
    return await user.save();
  }

  async findById(id, { includePassword = false } = {}) {
    let query = this.User.findById(id);
    if (includePassword) {
      query = query.select('+password');
    } else {
      query = query.select('-password');
    }
    return await query;
  }

  async findByEmail(email, includePassword = false) {
    let query = this.User.findOne({ email });
    if (includePassword) {
      query = query.select('+password');
    } else {
      query = query.select('-password');
    }
    return await query;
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
    // prevent accidental override of userId field
    if (updateData.userId) delete updateData.userId;

    return await this.User.findByIdAndUpdate(id, updateData, { 
      new: true, 
      runValidators: true 
    }).select('-password');
  }

  async delete(id) {
    return await this.User.findByIdAndDelete(id);
  }
}

module.exports = UserRepository;