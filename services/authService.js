const bcrypt = require('bcrypt');
const User = require('../models/User');
const { sign } = require('../utils/jwt');

class AuthService {
  async signup({ name, email, password, role }) {
    if (!email || !password) {
      throw new Error('email+password required');
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ 
      name, 
      email, 
      password: hashed, 
      role: role || 'client' 
    });
    await user.save();
    return { message: 'user created' };
  }

  async login({ email, password }) {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('invalid credentials');
    }
    const isValid = await bcrypt.compare(password, user.password || '');
    if (!isValid) {
      throw new Error('invalid credentials');
    }
    const token = sign({ id: user._id, role: user.role });
    return { 
      token, 
      user: { id: user._id, email: user.email, role: user.role } 
    };
  }

  async requestOtp({ email }) {
    // mock: always '123456'
    return { message: 'OTP sent (mock)', otp: '123456' };
  }

  async verifyOtp({ email, otp }) {
    if (otp !== '123456') {
      throw new Error('invalid otp');
    }
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ 
        email, 
        role: 'client', 
        name: email.split('@')[0] 
      });
      await user.save();
    }
    const token = sign({ id: user._id, role: user.role });
    return { token };
  }
}

module.exports = new AuthService();
