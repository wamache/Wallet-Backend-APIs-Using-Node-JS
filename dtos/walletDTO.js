class WalletRequestDTO {
    constructor({ currency }) {
      this.currency = currency || 'USD';
    }
  }
  
  class WalletResponseDTO {
    constructor(wallet) {
      this.id = wallet.id;
      this.walletNumber = wallet.walletNumber;
      this.address = wallet.address;
      this.balance = wallet.balance;
      this.currency = wallet.currency;
      this.status = wallet.status;
    }
  }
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
    WalletRequestDTO,
    WalletResponseDTO,
    WalletBalanceResponseDto,
  };
  
  // module.exports = { WalletRequestDTO, WalletResponseDTO };
  