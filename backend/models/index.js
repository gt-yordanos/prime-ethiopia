const sequelize = require('../config/database');
const fs = require('fs');
const path = require('path');

const db = {};

// Load all model files dynamically
fs.readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== 'index.js' &&
      file !== '.gitkeep' &&
      file.slice(-3) === '.js'
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize);
    db[model.name] = model;
  });

// Set up model associations
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Define associations between models
if (db.Payment && db.Merchant) {
  db.Payment.belongsTo(db.Merchant, {
    foreignKey: 'merchantId',
    as: 'merchant'
  });

  db.Merchant.hasMany(db.Payment, {
    foreignKey: 'merchantId',
    as: 'payments'
  });
}

db.sequelize = sequelize;
db.Sequelize = require('sequelize');

// Sync database function (for development)
db.syncDatabase = async () => {
  if (process.env.NODE_ENV === 'development') {
    await sequelize.sync({ alter: true });
    console.log('Database synchronized');
  }
};

module.exports = db;
