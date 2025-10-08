// const { Sequelize } = require('sequelize');
// require('dotenv').config();

// const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
//   host: process.env.DB_HOST,
//   dialect: 'mysql',
//   logging: false,
// });

// module.exports = { sequelize };

// const { Sequelize } = require('sequelize');
// require('dotenv').config();

// console.log('DB_HOST:', process.env.DB_HOST); // Debug print

// const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
//   host: process.env.DB_HOST,
//   port: process.env.DB_PORT,
//   dialect: process.env.DB_DIALECT || 'postgres',
//   logging: false,
//   dialectOptions: {
//     // Optional: force IPv4 (if needed)
//     family: 4,
//   },
// });

// module.exports = { sequelize };

// config/database.js
// config/database.js

// config/database.js
// ✅ GOOD — config/database.js

const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // needed for Render Postgres SSL
    },
  },
});

module.exports = sequelize;
