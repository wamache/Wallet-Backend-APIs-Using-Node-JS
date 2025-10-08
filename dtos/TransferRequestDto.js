class TransferRequestDto {
  constructor(data) {
    this.amount = parseFloat(data.amount);
    this.toWalletNumber = data.toWalletNumber;

    if (isNaN(this.amount) || this.amount <= 0) {
      throw new Error('Amount must be a positive number');
    }

    if (!this.toWalletNumber || typeof this.toWalletNumber !== 'string' || this.toWalletNumber.trim() === '') {
      throw new Error('Destination wallet number is required');
    }
  }
}

module.exports = TransferRequestDto;
