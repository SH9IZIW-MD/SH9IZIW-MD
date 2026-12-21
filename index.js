
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <h1>SH9IZW MD BOT</h1>
    <p>Bot backend is running!</p>
    <p>Status: Online</p>
  `);
});

app.get("/status", (req, res) => {
  res.json({
    bot: "SH9IZW MD BOT",
    status: "running"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SH9IZW MD BOT running on port ${PORT}`);
});
