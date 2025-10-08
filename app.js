const express = require('express');
const { sequelize } = require('./config/database'); // <-- destructure here
const userRoutes = require('./routes/userRoutes');
const walletRoutes = require('./routes/walletRoutes');
const setupSwagger = require('./config/swagger');

const app = express();
app.use(express.json());


app.use('/wallet', walletRoutes);

app.use('/user', userRoutes);
setupSwagger(app);

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ DB connected & synced');
    app.listen(PORT, () => {
      console.log(`🚀 Walletapp is running on http://localhost:${PORT}`);
      console.log(`📚 Swagger docs available at http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to connect to DB:', err);
  });
