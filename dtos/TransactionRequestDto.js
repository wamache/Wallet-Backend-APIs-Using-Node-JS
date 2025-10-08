class TransactionRequestDto {
    constructor({ walletId, type, amount, relatedWalletId = null }) {
      // Validate walletId
      if (!walletId || typeof walletId !== 'string' || walletId.trim() === '') {
        throw new Error("walletId is required and must be a non-empty string");
      }
  
      // Validate type
      const allowedTypes = ['deposit', 'withdraw', 'transfer'];
      if (!type || typeof type !== 'string' || !allowedTypes.includes(type.toLowerCase())) {
        throw new Error("Valid transaction type is required: 'deposit', 'withdraw', or 'transfer'");
      }
  
      // Validate amount
      const parsedAmount = parseFloat(amount);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        throw new Error("Valid amount is required and must be greater than zero");
      }
  
      // Assign properties
      this.walletId = walletId.trim();
      this.type = type.toLowerCase();
      this.amount = parsedAmount;
      this.relatedWalletId = relatedWalletId || null;
    }
  }
  
  module.exports = TransactionRequestDto;
  