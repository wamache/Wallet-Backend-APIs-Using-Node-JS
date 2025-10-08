const userService = require('../services/userService');
const { RegisterUserDTO, LoginUserDTO, updateProfileSchema, changePasswordSchema } = require('../dtos/userDTO');
// const {  } = require('../dtos/userDto');

class UserController {
  async register(req, res) {
    try {
      const registerDTO = new RegisterUserDTO(req.body);
      const user = await userService.register(registerDTO);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  async login(req, res) {
    try {
      const loginDTO = new LoginUserDTO(req.body);
      const { user, token } = await userService.login(loginDTO);
      res.json({ user, token });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }

  async getProfile(req, res) {
    try {
      const user = await userService.getUserById(req.user.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async updateProfile(req, res) {
    try {
      const { error } = updateProfileSchema.validate(req.body);
      if (error) return res.status(400).json({ message: error.details[0].message });

      const updatedUser = await userService.updateUser(req.user.id, req.body);
      res.json(updatedUser);
    } catch (err) {
      if (err.message === 'Email already in use') return res.status(409).json({ message: err.message });
      res.status(500).json({ message: err.message });
    }
  }

  async changePassword(req, res) {
    try {
      const { error } = changePasswordSchema.validate(req.body);
      if (error) return res.status(400).json({ message: error.details[0].message });

      await userService.changePassword(req.user.id, req.body.oldPassword, req.body.newPassword);
      res.json({ message: 'Password changed successfully' });
    } catch (err) {
      if (err.message === 'Old password incorrect') return res.status(400).json({ message: err.message });
      res.status(500).json({ message: err.message });
    }
  }

  async deleteUser(req, res) {
    try {
      await userService.deleteUser(req.user.id);
      res.json({ message: 'User deleted successfully' });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
   // ✅ ADD THIS FUNCTION TO FIX THE ERROR
   async verifyEmail(req, res) {
    try {
      const token = req.query.token;
      if (!token) {
        return res.status(400).json({ message: 'Token is missing' });
      }

      await userService.verifyEmail(token);
      res.json({ message: 'Email verified successfully!' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
  async forgotPassword(req, res) {
    try {
      await userService.forgotPassword(req.body.email);
      res.json({ message: 'Password reset link sent if email exists' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
  
  async resetPassword(req, res) {
    try {
      const { token, newPassword } = req.body;
      await userService.resetPassword(token, newPassword);
      res.json({ message: 'Password reset successful' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}

module.exports = new UserController();
