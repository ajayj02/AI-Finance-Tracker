const app = require("./app");

// macOS AirPlay Receiver uses port 5000 by default
const PORT = process.env.PORT || 5001;
const server = app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Set a different PORT in server/.env`);
  } else {
    console.error("Failed to start server:", err.message);
  }
  process.exit(1);
});
