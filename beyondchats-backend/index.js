const express = require("express");
const cors = require("cors");
const db = require("./db");
console.log("🔥 THIS INDEX.JS FILE IS RUNNING 🔥");


const app = express();

app.use(cors());
app.use(express.json());

// 🔹 TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// 🔹 GET ALL ARTICLES
app.get("/articles", (req, res) => {
  db.query("SELECT * FROM articles", (err, result) => {
    if (err) {
      console.log("ERROR:", err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

// 🔹 GET SINGLE ARTICLE BY ID (IMPORTANT)
app.get("/articles/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM articles WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.log("ERROR:", err);
        return res.status(500).send(err);
      }

      if (result.length === 0) {
        return res.status(404).json({ message: "Article not found" });
      }

      res.json(result[0]);
    }
  );
});

// 🔹 START SERVER
app.listen(3001, () => {
  console.log("Server running on port 3001");
});
