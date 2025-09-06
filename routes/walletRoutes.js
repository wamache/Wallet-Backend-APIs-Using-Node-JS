const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { authenticate } = require('../midleware/auth.middleware'); // fixed typo

/**
 * @swagger
 * tags:
 *   name: Wallets
 *   description: Wallet management
 */

/**
 * @swagger
 * /wallet:
 *   post:
 *     summary: Create a wallet for authenticated user
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               currency:
 *                 type: string
 *     responses:
 *       201:
 *         description: Wallet created
 */
router.post('/', authenticate, walletController.createWallet);

/**
 * @swagger
 * /wallet:
 *   get:
 *     summary: Get all wallets for current user
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of wallets
 */
router.get('/', authenticate, walletController.getUserWallets);

/**
 * @swagger
 * /wallet/{id}:
 *   get:
 *     summary: Get wallet by ID
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wallet found
 *       404:
 *         description: Wallet not found
 */
router.get('/:id', authenticate, walletController.getWalletById);

/**
 * @swagger
 * /wallet/{id}:
 *   delete:
 *     summary: Delete a wallet
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wallet deleted
 *       400:
 *         description: Unauthorized or not found
 */
router.delete('/:id', authenticate, walletController.deleteWallet);

/**
 * @swagger
 * /wallet/{walletNumber}/deposit:
 *   post:
 *     summary: Deposit funds into a wallet using wallet number
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: walletNumber
 *         in: path
 *         required: true
 *         description: Wallet number
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 100.00
 *     responses:
 *       200:
 *         description: Deposit successful
 */
router.post('/:walletNumber/deposit', authenticate, walletController.depositFunds);

/**
 * @swagger
 * /wallet/account/{walletNumber}/withdraw:
 *   post:
 *     summary: Withdraw funds from wallet using account number
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: walletNumber
 *         in: path
 *         required: true
 *         description: Wallet account number
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 50.00
 *     responses:
 *       200:
 *         description: Withdrawal successful
 */
router.post('/account/:walletNumber/withdraw', authenticate, walletController.withdrawFunds);

/**
 * @swagger
 * /wallet/account/{walletNumber}/transfer:
 *   post:
 *     summary: Transfer funds from wallet to another wallet by account number
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: walletNumber
 *         in: path
 *         required: true
 *         description: Source wallet account number
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - towalletNumber
 *               - amount
 *             properties:
 *               towalletNumber:
 *                 type: string
 *                 example: ACC987654
 *               amount:
 *                 type: number
 *                 example: 100.00
 *     responses:
 *       200:
 *         description: Transfer successful
 */
router.post('/account/:walletNumber/transfer', authenticate, walletController.transferFunds);

/**
 * @swagger
 * /wallet/{id}/transactions:
 *   get:
 *     summary: Get transaction history for a wallet
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: Wallet ID to fetch transactions for
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of transactions for the wallet
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: Transaction ID
 *                     example: "d290f1ee-6c54-4b01-90e6-d701748f0851"
 *                   walletId:
 *                     type: string
 *                     description: Wallet ID related to transaction
 *                   type:
 *                     type: string
 *                     description: Transaction type (deposit, withdraw, transfer)
 *                     example: "deposit"
 *                   amount:
 *                     type: number
 *                     description: Amount involved in the transaction
 *                     example: 150.00
 *                   relatedWalletId:
 *                     type: string
 *                     nullable: true
 *                     description: Related wallet ID for transfers (nullable)
 *                   timestamp:
 *                     type: string
 *                     format: date-time
 *                     description: Date and time of the transaction
 *                     example: "2024-04-27T14:15:22Z"
 *       400:
 *         description: Bad request or unauthorized
 *       401:
 *         description: Unauthorized (invalid or missing token)
 *       404:
 *         description: Wallet not found or access denied
 */
router.get('/:id/transactions', authenticate, walletController.getTransactionHistory);

// ✅ Get wallet balance
/**
 * @swagger
 * /wallet/{id}/balance:
 *   get:
 *     summary: Get balance of a wallet by ID
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wallet balance retrieved successfully
 *       403:
 *         description: Unauthorized or wallet not found
 */
router.get('/:id/balance', authenticate, walletController.getWalletBalance);


// ✅ Get wallet balance
/**
 * @swagger
 * /wallet/{walletNumber}/balance:
 *   get:
 *     summary: Get balance of a wallet by wallet number
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: walletNumber
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wallet balance retrieved successfully
 *       403:
 *         description: Unauthorized or wallet not found
 */
router.get('/:walletNumber/balance', authenticate, walletController.getWalletBalance);




// ✅ Freeze wallet
/**
 * @swagger
 * /wallet/{id}/freeze:
 *   post:
 *     summary: Freeze a wallet
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wallet frozen successfully
 *       403:
 *         description: Unauthorized or wallet not found
 */
router.post('/:id/freeze', authenticate, walletController.freezeWallet);


// ✅ Freeze wallet
/**
 * @swagger
 * /wallet/{walletNumber}/freeze:
 *   post:
 *     summary: Freeze a wallet
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: walletNumber
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wallet frozen successfully
 *       403:
 *         description: Unauthorized or wallet not found
 */
router.post('/:walletNumber/freeze', authenticate, walletController.freezeWallet);



// ✅ Unfreeze wallet
/**
 * @swagger
 * /wallet/{id}/unfreeze:
 *   post:
 *     summary: Unfreeze a wallet
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wallet unfrozen successfully
 *       403:
 *         description: Unauthorized or wallet not found
 */
router.post('/:id/unfreeze', authenticate, walletController.unfreezeWallet);


// ✅ Unfreeze wallet
/**
 * @swagger
 * /wallet/{walletNumber}/unfreeze:
 *   post:
 *     summary: Unfreeze a wallet
 *     tags: [Wallets]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - name: walletNumber
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Wallet unfrozen successfully
 *       403:
 *         description: Unauthorized or wallet not found
 */
router.post('/:walletNumber/unfreeze', authenticate, walletController.unfreezeWallet);




// ✅ Get supported currencies
/**
 * @swagger
 * /supported-currencies:
 *   get:
 *     summary: Get list of supported currencies
 *     tags: [Wallets]
 *     responses:
 *       200:
 *         description: Supported currencies retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 supportedCurrencies:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["USD", "EUR", "BTC"]
 *       500:
 *         description: Failed to retrieve currencies
 */
router.get('/supported-currencies', walletController.getSupportedCurrencies);




module.exports = router;
