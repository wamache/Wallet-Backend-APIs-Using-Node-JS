// dtos/wallet/DepositRequestDto.js

class DepositRequestDto {
    constructor({ amount }) {
      if (!amount || isNaN(amount) || amount <= 0) {
        throw new Error('Invalid deposit amount');
      }
  
      this.amount = parseFloat(amount);
    }
  }
  
  module.exports = DepositRequestDto;
  