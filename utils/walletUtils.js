const crypto = require('crypto');

function generateWalletNumber() {
  return 'WLT-' + crypto.randomBytes(6).toString('hex').toUpperCase();
}

function generateWalletAddress() {
  return crypto.randomBytes(16).toString('hex');
}

module.exports = {
  generateWalletNumber,
  generateWalletAddress,
};
