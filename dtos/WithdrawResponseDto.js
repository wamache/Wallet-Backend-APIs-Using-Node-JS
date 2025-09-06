class WithdrawResponseDto {
    constructor({ walletId, withdrawnAmount, newBalance, timestamp = new Date() }) {
      this.walletId = walletId;
      this.withdrawnAmount = withdrawnAmount;
      this.newBalance = newBalance;
      this.timestamp = timestamp.toISOString();
    }
  }
  
  module.exports = WithdrawResponseDto;
  