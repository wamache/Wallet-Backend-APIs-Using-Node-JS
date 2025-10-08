// src/dtos/user.dto.js
const Joi = require('joi');

class RegisterUserDTO {
    constructor({ firstName, middleName, lastName, email, password }) {
      this.firstName = firstName;
      this.middleName = middleName;
      this.lastName = lastName;
      this.email = email;
      this.password = password;
    }
  }
  
  class LoginUserDTO {
    constructor({ email, password }) {
      this.email = email;
      this.password = password;
    }
  }
  
  class UserResponseDTO {
    constructor({ id, firstName, middleName, lastName, email }) {
      this.id = id;
      this.firstName = firstName;
      this.middleName = middleName;
      this.lastName = lastName;
      this.email = email;
    }
  }
  
  

const updateProfileSchema = Joi.object({
  firstName: Joi.string().optional(),
  middleName: Joi.string().allow(null, '').optional(),
  lastName: Joi.string().optional(),
  email: Joi.string().email().optional(),
});

const changePasswordSchema = Joi.object({
  oldPassword: Joi.string().required(),
  newPassword: Joi.string().min(6).required(),
});

module.exports = { RegisterUserDTO, LoginUserDTO, UserResponseDTO,
  updateProfileSchema,
  changePasswordSchema,
};