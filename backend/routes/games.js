const express = require("express");

const router = express.Router();
const gamesController = require("../controllers/gamesController");

router.get("/list", gamesController.listGames);

module.exports = router;
