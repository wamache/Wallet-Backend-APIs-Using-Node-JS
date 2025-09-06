class TransferResponseDto {
    constructor({ fromWalletId, toWalletId, transferredAmount, fromNewBalance, toNewBalance, timestamp = new Date() }) {
      this.fromWalletId = fromWalletId;
      this.toWalletId = toWalletId;
      this.transferredAmount = transferredAmount;
      this.fromNewBalance = fromNewBalance;
      this.toNewBalance = toNewBalance;
      this.timestamp = timestamp.toISOString();
    }
  }
  
  module.exports = TransferResponseDto;
  