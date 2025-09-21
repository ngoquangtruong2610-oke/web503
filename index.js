const express = require("express");
const app = express();
const PORT = 3000;

// Endpoint 1: /api/posts/greet?name=Ken
app.get("/api/posts/greet", (req, res) => {
  const name = req.query.name || "Guest"; // lấy name từ query string
  res.json({ message: `Hello, ${name}` });
});

// Endpoint 2: /api/posts/sum?a=5&b=7
app.get("/api/posts/sum", (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: "Vui lòng truyền đúng số a và b" });
  }

  res.json({ result: a + b });
});

// Chạy server
app.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
});
