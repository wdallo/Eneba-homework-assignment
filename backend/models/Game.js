const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Game = sequelize.define("Game", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  platform: { type: DataTypes.STRING },
  region: { type: DataTypes.STRING },
  price: { type: DataTypes.DECIMAL(10, 2) },
  old_price: { type: DataTypes.DECIMAL(10, 2) },
  discount_percent: { type: DataTypes.INTEGER },
  cashback: { type: DataTypes.DECIMAL(10, 2) },
  image_url: { type: DataTypes.STRING },
  sales_count: { type: DataTypes.INTEGER },
  app_type: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT },
});

module.exports = Game;
