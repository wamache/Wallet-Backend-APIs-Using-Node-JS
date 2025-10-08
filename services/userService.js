const userRepository = require('../repositories/userRepository');
const { UserResponseDTO } = require('../dtos/userDTO');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { generateToken } = require('../utils/jwtUtils');
const { Op } = require('sequelize');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

class UserService {
  async register(registerDTO) {
    // Check if email already exists
    const existingUser = await userRepository.findByEmail(registerDTO.email);
    if (existingUser) {
      throw new Error('Email already in use');
    }

    // Create user with isVerified false by default (make sure your User model defaults this)
    const user = await userRepository.create({
      ...registerDTO,
      isVerified: false,
      verificationToken: null,
    });

    // Generate verification token
    const verificationToken = crypto.randomBytes(32).toString('hex');

    // Save verification token in user record
    user.verificationToken = verificationToken;
    await user.save();

    // Send verification email
    await sendVerificationEmail(user.email, verificationToken);

    return new UserResponseDTO(user);
  }

  async verifyEmail(token) {
    if (!token) throw new Error('Verification token is required');

    const user = await User.findOne({ where: { verificationToken: token } });
    if (!user) {
      throw new Error('Invalid or expired verification token');
    }

    user.isVerified = true;
    user.verificationToken = null;
    await user.save();

    return new UserResponseDTO(user);
  }

  async login(loginDTO) {
    const user = await userRepository.findByEmail(loginDTO.email);
    if (!user) {
      throw new Error('Invalid email or password');
    }
    if (!user.isVerified) {
      throw new Error('Please verify your email before logging in');
    }

    const isPasswordValid = await user.validatePassword(loginDTO.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    const token = generateToken(user.id);
    return { user: new UserResponseDTO(user), token };
  }

  async getUserById(id) {
    return User.findByPk(id, { attributes: { exclude: ['password'] } });
  }

  async updateUser(id, data) {
    if (data.email) {
      const emailExists = await User.findOne({
        where: {
          email: data.email,
          id: { [Op.ne]: id },
        },
      });

      if (emailExists) {
        throw new Error('Email already in use');
      }
    }

    await User.update(data, { where: { id } });
    return this.getUserById(id);
  }

  async changePassword(id, oldPassword, newPassword) {
    const user = await User.findByPk(id);
    if (!user) throw new Error('User not found');

    const validPassword = await user.validatePassword(oldPassword);
    if (!validPassword) throw new Error('Old password incorrect');

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    await user.save();
  }

  async deleteUser(id) {
    return User.destroy({ where: { id } });
  }
  async forgotPassword(email) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('User with this email does not exist');
    }
  
    // Generate reset token
    const token = crypto.randomBytes(32).toString('hex');
    const expiry = Date.now() + 1000 * 60 * 15; // 15 minutes
  
    user.resetPasswordToken = token;
    user.resetPasswordExpires = new Date(expiry);
    await user.save();
  
    const resetUrl = `http://localhost:3000/reset-password?token=${token}`;
  
    // Send email
    const transporter = nodemailer.createTransport({
      host: 'localhost',
      port: 1025,
      secure: false,
    });
  
    const message = {
      from: 'no-reply@walletapp.com',
      to: user.email,
      subject: 'Reset your password',
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. This link will expire in 15 minutes.</p>`,
    };
  
    await transporter.sendMail(message);
  }
  
  async resetPassword(token, newPassword) {
    const user = await User.findOne({
      where: {
        resetPasswordToken: token,
        resetPasswordExpires: { [Op.gt]: new Date() }, // token not expired
      },
    });
  
    if (!user) {
      throw new Error('Invalid or expired token');
    }
  
    // Update password and clear token fields
    user.password = await bcrypt.hash(newPassword, 10);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();
  }


}


async function sendVerificationEmail(email, token) {
  const transporter = nodemailer.createTransport({
    host: 'localhost', // MailHog SMTP server
    port: 1025,
    secure: false,
  });

  const verificationUrl = `http://localhost:3000/user/verify-email?token=${token}`;

  const message = {
    from: 'no-reply@yourdomain.com',
    to: email,
    subject: 'Verify your email',
    html: `<p>Please verify your email by clicking <a href="${verificationUrl}">here</a></p>`,
  };

  await transporter.sendMail(message);
}



module.exports = new UserService();
