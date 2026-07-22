const path = require("path");
const express = require("express");
const cors = require("cors");

require("dotenv").config({ path: path.join(__dirname, ".env") });

const aiRoutes = require("./routes/ai");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/ai", aiRoutes);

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

module.exports = app;
