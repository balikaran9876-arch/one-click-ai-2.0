const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "One Click AI 2.0",
    founder: "Satvik Rao",
    status: "Online",
    message: "KRISH AI backend ready!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`One Click AI running on port ${PORT}`);
});
