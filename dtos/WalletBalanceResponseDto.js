class WalletBalanceResponseDto {
    constructor(wallet) {
      this.walletId = wallet.id;
      this.walletNumber = wallet.walletNumber;
      this.balance = wallet.balance;
      this.currency = wallet.currency;
      this.status = wallet.status;
    }
  }
  
  module.exports = {
    WalletBalanceResponseDto,
  };
  