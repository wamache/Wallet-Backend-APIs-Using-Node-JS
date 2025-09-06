const walletRepository = require('../repositories/walletRepository');
const transactionRepository = require('../repositories/transactionRepository');

const {
  WalletResponseDTO,
  WalletBalanceResponseDto,
} = require('../dtos/walletDTO');

const DepositResponseDto = require('../dtos/DepositResponseDto');
const WithdrawResponseDto = require('../dtos/WithdrawResponseDto');
const TransferResponseDto = require('../dtos/TransferResponseDto');
const TransactionRequestDto = require('../dtos/TransactionRequestDto');

const {
  generateWalletNumber,
  generateWalletAddress,
} = require('../utils/walletUtils');

class WalletService {
  async createWallet(userId, requestDTO) {
    const walletData = {
      userId,
      walletNumber: generateWalletNumber(),
      address: generateWalletAddress(),
      currency: requestDTO.currency,
      balance: 0,
    };
    const wallet = await walletRepository.create(walletData);
    return new WalletResponseDTO(wallet);
  }

  async getUserWallets(userId) {
    const wallets = await walletRepository.findByUserId(userId);
    return wallets.map(wallet => new WalletResponseDTO(wallet));
  }

  async getWalletById(id) {
    const wallet = await walletRepository.findById(id);
    if (!wallet) throw new Error('Wallet not found');
    return new WalletResponseDTO(wallet);
  }

  async deleteWallet(id, userId) {
    const wallet = await walletRepository.findById(id);
    if (!wallet || wallet.userId !== userId) {
      throw new Error('Wallet not found or unauthorized');
    }
    await walletRepository.delete(id);
  }

  async depositByWalletNumber(walletNumber, userId, amount) {
    const wallet = await walletRepository.findByWalletNumberAndUser(walletNumber, userId);
    if (!wallet) throw new Error('Wallet not found or access denied');
    if (amount <= 0) throw new Error('Deposit amount must be greater than zero');

    const newBalance = parseFloat(wallet.balance) + amount;
    await walletRepository.updateBalance(wallet.id, amount);

    await transactionRepository.create({
      walletId: wallet.id,
      type: 'deposit',
      amount,
      timestamp: new Date(),
    });

    return new DepositResponseDto({ walletId: wallet.id, newBalance });
  }

  async withdrawByWalletNumber(walletNumber, userId, amount) {
    const wallet = await walletRepository.findByWalletNumberAndUser(walletNumber, userId);
    if (!wallet) throw new Error('Wallet not found or access denied');
    if (amount <= 0) throw new Error('Withdrawal amount must be greater than zero');
    if (wallet.balance < amount) throw new Error('Insufficient funds');

    const newBalance = parseFloat(wallet.balance) - amount;
    await walletRepository.updateBalance(wallet.id, -amount);

    await transactionRepository.create({
      walletId: wallet.id,
      type: 'withdraw',
      amount,
      timestamp: new Date(),
    });

    return new WithdrawResponseDto({ walletId: wallet.id, newBalance });
  }

  async transferByWalletNumbers(fromWalletNumber, toWalletNumber, userId, amount) {
    if (fromWalletNumber === toWalletNumber) {
      throw new Error('Cannot transfer to the same wallet');
    }
    if (amount <= 0) {
      throw new Error('Transfer amount must be greater than zero');
    }

    const fromWallet = await walletRepository.findByWalletNumberAndUser(fromWalletNumber, userId);
    if (!fromWallet) throw new Error('Source wallet not found or access denied');

    const toWallet = await walletRepository.findByWalletNumber(toWalletNumber);
    if (!toWallet) throw new Error('Destination wallet not found');

    if (fromWallet.balance < amount) throw new Error('Insufficient funds in source wallet');

    await walletRepository.updateBalance(fromWallet.id, -amount);
    await walletRepository.updateBalance(toWallet.id, amount);

    await transactionRepository.create({
      walletId: fromWallet.id,
      relatedWalletId: toWallet.id,
      type: 'transfer',
      amount,
      timestamp: new Date(),
    });

    await transactionRepository.create({
      walletId: toWallet.id,
      relatedWalletId: fromWallet.id,
      type: 'deposit',
      amount,
      timestamp: new Date(),
    });

    return new TransferResponseDto({
      fromWalletId: fromWallet.id,
      toWalletId: toWallet.id,
      amount,
      fromBalance: parseFloat(fromWallet.balance) - amount,
      toBalance: parseFloat(toWallet.balance) + amount,
    });
  }

  async getTransactionHistory(walletId, userId) {
    const wallet = await walletRepository.findById(walletId);
    if (!wallet || wallet.userId !== userId) {
      throw new Error('Wallet not found or access denied');
    }

    const transactions = await transactionRepository.findByWalletId(walletId);
    return transactions.map(tx => new TransactionRequestDto(tx));
  }



  async getBalance(walletId, userId) {
    const wallet = await walletRepository.findById(walletId);
    if (!wallet || wallet.userId !== userId) {
      throw new Error('Unauthorized or wallet not found');
    }
    return new WalletBalanceResponseDto(wallet);
  }

  async getBalance(walletNumber, userId) {
    const wallet = await walletRepository.findByWalletNumber(walletNumber);
    if (!wallet || wallet.userId !== userId) {
      throw new Error('Unauthorized or wallet not found');
    }
    return new WalletBalanceResponseDto(wallet);
  }



  async freezeWallet(walletId, userId) {
    const wallet = await walletRepository.findById(walletId);
    if (!wallet || wallet.userId !== userId) {
      throw new Error('Unauthorized or wallet not found');
    }
    const updated = await walletRepository.setStatus(walletId, 'frozen');
    return new WalletBalanceResponseDto(updated);
  }

  async freezeWallet(walletNumber, userId) {
    const wallet = await walletRepository.findByWalletNumber(walletNumber);
    if (!wallet || wallet.userId !== userId) {
      throw new Error('Unauthorized or wallet not found');
    }
    const updated = await walletRepository.setStatus(walletId, 'frozen');
    return new WalletBalanceResponseDto(updated);
  }

  async unfreezeWallet(walletNumber, userId) {
    const wallet = await walletRepository.findByWalletNumber(walletNumber);
    if (!wallet || wallet.userId !== userId) {
      throw new Error('Unauthorized or wallet not found');
    }
    const updated = await walletRepository.setStatus(walletId, 'active');
    return new WalletBalanceResponseDto(updated);
  }

  async unfreezeWallet(walletId, userId) {
    const wallet = await walletRepository.findById(walletId);
    if (!wallet || wallet.userId !== userId) {
      throw new Error('Unauthorized or wallet not found');
    }
    const updated = await walletRepository.setStatus(walletId, 'active');
    return new WalletBalanceResponseDto(updated);
  }


  async getSupportedCurrencies() {
    const currencies = await walletRepository.getSupportedCurrencies();
  
    if (!currencies || currencies.length === 0) {
      throw new Error('No supported currencies found');
    }
  
    // In the future, you can add exchange rates here before returning.
    return currencies;

    // return walletRepository.getSupportedCurrencies();
  }



  
}

module.exports = new WalletService();
