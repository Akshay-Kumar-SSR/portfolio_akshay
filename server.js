const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "feedback.json";

// Create file if not exists
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, JSON.stringify([]));
}

// POST feedback
app.post("/feedback", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  data.push({
    name: req.body.name,
    message: req.body.message,
    date: new Date()
  });

  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

  console.log("Saved to JSON file");
  res.send({ success: true });
});

// GET feedback
app.get("/feedback", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  res.send(data);
});

app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});