class WithdrawRequestDto {
    constructor(data) {
      this.amount = parseFloat(data.amount);
      if (isNaN(this.amount) || this.amount <= 0) {
        throw new Error('Amount must be a positive number');
      }
    }
  }
  
  module.exports = WithdrawRequestDto;