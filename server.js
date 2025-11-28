const express = require("express");
const app = express();

app.use(express.json());

// JSON response API
app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello JSON!",
    time: new Date().toISOString()
  });
});
app.get("/api/user", (req, res) => {
  res.json({
    name: "Taro",
    age: 20
  });
});
app.get("/api/status", (req, res) => {
  res.json({
    status: "OK",
    uptime: process.uptime()
  });
});
app.post("/api/send", (req, res) => {
  console.log("受け取ったデータ:", req.body);
  res.json({
    status: "OK",
    received: req.body
  });
});

app.listen(3000, () => {
  console.log("Server listening on port 3000");
});
