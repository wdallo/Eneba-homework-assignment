/// Auto script for creating data to sql for testing
/// run node backend/sync.js
// to import data if needed

const sequelize = require("./config/database");
const Game = require("./models/Game");

async function createDummyData() {
  await sequelize.sync({ force: true });
  console.log("Games table was created - HURA !!!");
  await Game.bulkCreate([
    {
      name: "FIFA 23",
      platform: "Steam",
      region: "EU",
      price: 59.99,
      old_price: 69.99,
      discount_percent: 14,
      cashback: 2.0,
      image_url:
        "https://imgproxy.eneba.games/CyDsnIpcDjQtbhI036AjArfYnIKhf57cno7x3IyLED0/rs:fit:350/ar:1/czM6Ly9wcm9kdWN0/cy5lbmViYS5nYW1l/cy9wcm9kdWN0cy9x/V0I1Y2ktTlRHOU1s/WndWVFlSX2wwMHpj/M3ktQzRxYnVhSjht/QTdFc0dzLmpwZw",
      sales_count: 1200,
      app_type: "Game",
      description:
        "The latest installment in the FIFA series with updated teams and features.",
    },
    {
      name: "Red Dead Redemption 2",
      platform: "Epic Games",
      region: "US",
      price: 39.99,
      old_price: 59.99,
      discount_percent: 33,
      cashback: 1.5,
      image_url:
        "https://imgproxy.eneba.games/tu549LEUplABdZYi6HtHy7WSgy9Fo0Vsg_GAdmP8St8/rs:fit:350/ar:1/czM6Ly9wcm9kdWN0/cy5lbmViYS5nYW1l/cy9wcm9kdWN0cy9o/OEZLcDZuM2xvRUot/RXY0aHM1RXRDREJ0/QTR5VkZKVEdFdHRp/bTBob3cwLmpwZWc",
      sales_count: 950,
      app_type: "Steam",
      description: "Epic Western adventure from Rockstar Games.",
    },
    {
      name: "Split Fiction",
      platform: "Xbox",
      region: "Global",
      price: 29.99,
      old_price: 34.99,
      discount_percent: 14,
      cashback: 0.75,
      image_url:
        "https://imgproxy.eneba.games/SsRhPEbDSZtWCBrEgVHktrbwSb03yutgjhR157FC76c/rs:fit:350/ar:1/czM6Ly9wcm9kdWN0/cy5lbmViYS5nYW1l/cy9wcm9kdWN0cy9z/cHNhQjAwRmRUOHJK/dW9uVGhGXzN5dksz/cjBuUWhDY0IwX2lB/VDh4Q25NLmpwZw",
      sales_count: 300,
      app_type: "Game",
      description: "A narrative-driven puzzle game.",
    },
  ]);
  console.log("Initial Data inserted!");
  process.exit();
}

createDummyData().catch((error) => {
  console.error("Error creating table or inserting data: ", error);
  process.exit(1);
});
