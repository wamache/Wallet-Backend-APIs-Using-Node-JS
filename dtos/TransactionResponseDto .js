class TransactionResponseDto {
    constructor({ id, walletId, type, amount, relatedWalletId, timestamp }) {
      this.id = id;
      this.walletId = walletId;
      this.type = type;
      this.amount = amount;
      this.relatedWalletId = relatedWalletId || null;
      this.timestamp = timestamp.toISOString();
    }
  }
  
  module.exports = TransactionResponseDto;
  