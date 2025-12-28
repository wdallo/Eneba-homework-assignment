require("dotenv").config();

let sequelize;

if (process.env.DB_TYPE === "postgres") {
  // Remote Postgres
  const { Sequelize } = require("sequelize");
  sequelize = new Sequelize(process.env.POSTGRES_URL, {
    dialect: "postgres",
    logging: false,
  });
} else {
  // Local SQLite
  const { Sequelize } = require("sequelize");
  sequelize = new Sequelize({
    dialect: "sqlite",
    storage: process.env.SQLITE_FILE || "./config/database.sqlite",
    logging: false,
  });
}

module.exports = sequelize;
