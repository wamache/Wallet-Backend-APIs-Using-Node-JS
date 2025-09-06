
const User = require('../models/User');

class UserRepository {
  async create(userData) {
    return User.create(userData);
  }

  async findByEmail(email) {
    return User.findOne({ where: { email } });
  }
  

  async findById(id) {
    return User.findByPk(id);
  }

  async  findByVerificationToken(token) {
    return User.findOne({ where: { verificationToken: token } });
  }

  
}

module.exports = new UserRepository();
