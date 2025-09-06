const Wallet = require('../models/Wallet');

class WalletRepository {
  // ✅ Create a new wallet
  async create(walletData) {
    return await Wallet.create(walletData);
  }

  // ✅ Find a wallet by its ID (primary key)
  async findById(id) {
    if (!id) throw new Error('Wallet ID is required');
    return await Wallet.findByPk(id);
  }

  // ✅ Find all wallets belonging to a specific user
  async findByUserId(userId) {
    return await Wallet.findAll({ where: { userId } });
  }

  // ✅ Find a wallet by its unique walletNumber
  async findByWalletNumber(walletNumber) {
    return await Wallet.findOne({ where: { walletNumber } });
  }

  // ✅ Find a wallet by walletNumber and userId for ownership check
  async findByWalletNumberAndUser(walletNumber, userId) {
    return await Wallet.findOne({ where: { walletNumber, userId } });
  }

  // ✅ Update wallet by ID with new data
  async update(id, updateData) {
    const wallet = await this.findById(id);
    if (!wallet) return null;
    Object.assign(wallet, updateData);
    await wallet.save();
    return wallet;
  }

  // ✅ Delete a wallet by its ID
  async delete(id) {
    const wallet = await this.findById(id);
    if (!wallet) return null;
    await wallet.destroy();
    return true;
  }

  // ✅ Delete a wallet by ID and userId (authorization check)
  async deleteByIdAndUser(id, userId) {
    const wallet = await Wallet.findOne({ where: { id, userId } });
    if (!wallet) throw new Error('Wallet not found or unauthorized');
    await wallet.destroy();
  }

  // ✅ Update balance (can be positive or negative)
  async updateBalance(walletId, amount) {
    const wallet = await this.findById(walletId);
    if (!wallet) throw new Error('Wallet not found');
    wallet.balance = parseFloat(wallet.balance) + parseFloat(amount);
    await wallet.save();
    return wallet;
  }

  // ✅ Set the wallet's status (e.g., active, frozen, closed)
  async setStatus(walletId, status) {
    const wallet = await this.findById(walletId);
    if (!wallet) throw new Error('Wallet not found');
    wallet.status = status;
    await wallet.save();
    return wallet;
  }



  // ✅ Return a list of supported currencies
  // const getSupportedCurrencies = async () => {
    async getSupportedCurrencies() {
    const results = await Currency.findAll({
      where: { isSupported: true },
      attributes: ['code'],
      raw: true,
    });
  
    return results.map(currency => currency.code); // e.g., ['USD', 'BTC']
  };
  

  
  // async getSupportedCurrencies() {
  //   return [
  //     // 🌍 Fiat currencies
  //     'USD', 'EUR', 'GBP', 'CAD', 'AUD', 'NZD', 'JPY', 'CNY',
  //     'INR', 'CHF', 'ZAR', 'SGD', 'NGN', 'KES', 'BRL',

  //     // ₿ Cryptocurrencies
  //     'BTC', 'ETH', 'USDT', 'USDC', 'BNB', 'SOL',
  //     'XRP', 'ADA', 'DOGE', 'MATIC'
  //   ];
  // }
}

module.exports = new WalletRepository();
