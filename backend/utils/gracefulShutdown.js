/**
 * Sets up graceful shutdown for a Node.js HTTP server.
 *
 * @param {import('http').Server} server - The HTTP server instance to close gracefully.
 * @param {Array<Function>} cleanupTasks - An array of async functions to run before shutdown (e.g., closing DB connections).
 *
 * Listens for SIGTERM and SIGINT signals, runs cleanup tasks, closes the server,
 * and forces exit after 10 seconds if not finished.
 */
const gracefulShutdown = (server, cleanupTasks = []) => {
  const shutdown = async () => {
    console.log("Shutting down gracefully...");
    for (const task of cleanupTasks) {
      await task();
    }
    server.close(() => {
      console.log("HTTP server closed.");
      process.exit(0);
    });
    setTimeout(() => {
      console.error("Force shutdown.");
      process.exit(1);
    }, 10000);
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
};

module.exports = gracefulShutdown;
