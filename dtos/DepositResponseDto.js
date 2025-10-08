// dtos/wallet/DepositResponseDto.js

class DepositResponseDto {
    constructor({ walletId, newBalance }) {
      this.walletId = walletId;
      this.newBalance = parseFloat(newBalance);
      this.message = 'Deposit successful';
    }
  }
  
  module.exports = DepositResponseDto;
  