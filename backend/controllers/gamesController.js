const Game = require("../models/Game");
const Fuse = require("fuse.js");
/**
 * Lists games with optional fuzzy search using Fuse.js.
 *
 * @param {import('express').Request} req - Express request object.
 * @param {Object} req.query - Query parameters.
 * @param {string} [req.query.search] - Optional search term for fuzzy matching (2-50 characters, alphanumeric, spaces, hyphens, periods).
 * @param {import('express').Response} res - Express response object.
 * @returns {Promise<void>} Resolves when the response is sent.
 *
 * @description
 * Returns a JSON response with games data:
 * - Success (200): { data: Game[], count: number, timestamp: string, searchTerm?: string }
 * - Validation Error (422): { error: string, timestamp: string }
 * - Timeout Error (408): { error: string, timestamp: string }
 * - Server Error (500): { error: string, timestamp: string }
 *
 * @throws {422} If search term is invalid.
 * @throws {408} If request times out.
 * @throws {500} On server/database error.
 */
exports.listGames = async (req, res) => {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error("Request timeout")), 10000);
  });

  try {
    const search = req.query.search?.toString()?.trim();

    // Set security headers early
    res.set({
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "X-XSS-Protection": "1; mode=block",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    });

    if (!search) {
      const gamesPromise = Game.findAll({
        attributes: [
          "id",
          "name",
          "platform",
          "region",
          "price",
          "old_price",
          "discount_percent",
          "cashback",
          "image_url",
          "sales_count",
          "app_type",
          "description",
        ],
        order: [["name", "ASC"]],
        limit: 100,
        subQuery: false,
      });

      const games = await Promise.race([gamesPromise, timeout]);
      clearTimeout(timeoutId);

      res.set("Cache-Control", "private, max-age=600");
      return res.json({
        data: games,
        count: games.length,
        timestamp: new Date().toISOString(),
      });
    }

    // Input validation (keep as is)
    if (
      typeof search !== "string" ||
      search.length < 2 ||
      search.length > 50 ||
      !/^[\w\s\-\.]+$/.test(search)
    ) {
      clearTimeout(timeoutId);
      return res.status(422).json({
        error:
          "Invalid search term. Use only letters, numbers, spaces, hyphens, and periods (2-50 characters).",
        timestamp: new Date().toISOString(),
      });
    }

    // Fetch all games (or a reasonable subset)
    const allGamesPromise = Game.findAll({
      attributes: [
        "id",
        "name",
        "platform",
        "region",
        "price",
        "old_price",
        "discount_percent",
        "cashback",
        "image_url",
        "sales_count",
        "app_type",
        "description",
      ],
      order: [["name", "ASC"]],
      limit: 500, // adjust as needed for performance
      subQuery: false,
    });

    const allGames = await Promise.race([allGamesPromise, timeout]);
    clearTimeout(timeoutId);

    // Fuse.js fuzzy search
    const fuse = new Fuse(allGames, {
      keys: ["name"],
      threshold: 0.4, // adjust for more/less fuzziness
      minMatchCharLength: 2,
    });

    const fuzzyResults = fuse.search(search).map((r) => r.item);

    res.set("Cache-Control", "private, max-age=300");

    res.json({
      data: fuzzyResults.slice(0, 25), // limit results
      count: fuzzyResults.length,
      searchTerm: search,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    clearTimeout(timeoutId);

    if (error.message === "Request timeout") {
      return res.status(408).json({
        error: "Request timeout. Please try again.",
        timestamp: new Date().toISOString(),
      });
    }

    console.error("Database error in listGames:", {
      message: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      query: req.query,
      timestamp: new Date().toISOString(),
    });

    res.status(500).json({
      error: "Search temporarily unavailable. Please try again later.",
      timestamp: new Date().toISOString(),
    });
  }
};
