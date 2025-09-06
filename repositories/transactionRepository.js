const Transaction = require('../models/Transaction');

class TransactionRepository {
  async create(transactionData) {
    return Transaction.create(transactionData);
  }

  async findByWalletId(walletId) {
    return Transaction.findAll({
      where: { walletId },
      order: [['timestamp', 'DESC']],
    });
  }
}

module.exports = new TransactionRepository();
