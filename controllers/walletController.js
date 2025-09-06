const walletService = require('../services/walletService');

const { WalletRequestDTO, WalletBalanceResponseDto } = require('../dtos/walletDTO');
const DepositRequestDto = require('../dtos/DepositRequestDto');
const WithdrawRequestDto = require('../dtos/WithdrawRequestDto');
const TransferRequestDto = require('../dtos/TransferRequestDto');

const walletController = {
  createWallet: async (req, res) => {
    try {
      const dto = new WalletRequestDTO(req.body);
      const wallet = await walletService.createWallet(req.user.id, dto);
      res.status(201).json(wallet);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  getUserWallets: async (req, res) => {
    try {
      const wallets = await walletService.getUserWallets(req.user.id);
      res.status(200).json(wallets);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  getWalletById: async (req, res) => {
    try {
      const wallet = await walletService.getWalletById(req.params.id);
      res.status(200).json(wallet);
    } catch (err) {
      res.status(404).json({ message: err.message });
    }
  },

  deleteWallet: async (req, res) => {
    try {
      await walletService.deleteWallet(req.params.id, req.user.id);
      res.status(200).json({ message: 'Wallet deleted successfully' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  depositFunds: async (req, res) => {
    try {
      const depositDto = new DepositRequestDto(req.body);
      const { walletNumber } = req.params;
      const response = await walletService.depositByWalletNumber(walletNumber, req.user.id, depositDto.amount);
      res.status(200).json(response);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  withdrawFunds: async (req, res) => {
    try {
      const withdrawDto = new WithdrawRequestDto(req.body);
      const { walletNumber } = req.params;
      const response = await walletService.withdrawByWalletNumber(walletNumber, req.user.id, withdrawDto.amount);
      res.status(200).json(response);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  transferFunds: async (req, res) => {
    try {
      console.log('Request body:', req.body);

      const transferDto = new TransferRequestDto(req.body);

      const { walletNumber } = req.params;

      const response = await walletService.transferByWalletNumbers(
        walletNumber,
        transferDto.toWalletNumber,
        req.user.id,
        transferDto.amount
      );

      res.status(200).json(response);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  getTransactionHistory: async (req, res) => {
    try {
      const walletId = req.params.id;
      const transactions = await walletService.getTransactionHistory(walletId, req.user.id);
      res.status(200).json(transactions);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  getWalletBalance: async (req, res) => {
    try {
      const walletId = req.params.id;
      const response = await walletService.getBalance(walletId, req.user.id);
      res.status(200).json(response);
    } catch (error) {
      res.status(403).json({ message: error.message });
    }
  },

  getWalletBalance: async (req, res) => {
    try {
      const walletNumber = req.params.id;
      const response = await walletService.getBalance(walletNumber, req.user.id);
      res.status(200).json(response);
    } catch (error) {
      res.status(403).json({ message: error.message });
    }
  },

  freezeWallet: async (req, res) => {
    try {
      const walletId = req.params.id;
      const response = await walletService.freezeWallet(walletId, req.user.id);
      res.status(200).json(response);
    } catch (error) {
      res.status(403).json({ message: error.message });
    }
  },

  freezeWallet: async (req, res) => {
    try {
      const walletNumber = req.params.id;
      const response = await walletService.freezeWallet(walletNumber, req.user.id);
      res.status(200).json(response);
    } catch (error) {
      res.status(403).json({ message: error.message });
    }
  },

  unfreezeWallet: async (req, res) => {
    try {
      const walletNumber = req.params.id;
      const response = await walletService.unfreezeWallet(walletNumber, req.user.id);
      res.status(200).json(response);
    } catch (error) {
      res.status(403).json({ message: error.message });
    }
  },

  unfreezeWallet: async (req, res) => {
    try {
      const walletId = req.params.id;
      const response = await walletService.unfreezeWallet(walletId, req.user.id);
      res.status(200).json(response);
    } catch (error) {
      res.status(403).json({ message: error.message });
    }
  },
  getSupportedCurrencies: async (_req, res) => {
    try {
      const currencies = await walletService.getSupportedCurrencies();
      res.status(200).json({ supportedCurrencies: currencies });
    } catch (error) {
      console.error('Error fetching supported currencies:', error);
      res.status(500).json({ message: 'Failed to fetch supported currencies' });
    }
  }
};

module.exports = walletController;
