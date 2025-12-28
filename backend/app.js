const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
require("dotenv").config();

const limiter = require("./middleware/rateLimiter");
const sequelize = require("./config/database");
const gamesRouter = require("./routes/games");

const app = express();

const gracefulShutdown = require("./utils/gracefulShutdown");

const port = process.env.BACKEND_PORT || 3000;

// Security middleware
app.use(helmet());
app.use(limiter);

// CORS and body parsing
app.use(cors());
app.use(express.json());

// Routes
app.use("/", gamesRouter);

sequelize.sync().then(() => {
  const server = app.listen(port, () =>
    console.log(
      `Backend is up and running on ${port} | Selected DataBase is: ${process.env.DB_TYPE}`
    )
  );

  gracefulShutdown(server, [
    async () => {
      await sequelize.close();
      console.log("Database connection closed.");
    },
  ]);
});
