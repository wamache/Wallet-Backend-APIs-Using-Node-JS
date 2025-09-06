const path = require('path');
const fs = require('fs');
const { Currency } = require('../models');
const sequelize = require('../config/database'); // adjust path if needed

const seedCurrencies = async () => {
  try {
    const currenciesPath = path.join(__dirname, 'currencies.json');
    const rawData = fs.readFileSync(currenciesPath, 'utf-8');
    const currencies = JSON.parse(rawData);

    await sequelize.sync({ alter: true }); // sync DB schema

    for (const currency of currencies) {
      await Currency.findOrCreate({
        where: { code: currency.code },
        defaults: {
          name: currency.name,
          isSupported: true,
        },
      });
    }

    console.log(`✅ Seeded ${currencies.length} currencies.`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding currencies:', err);
    process.exit(1);
  }
};

seedCurrencies();
