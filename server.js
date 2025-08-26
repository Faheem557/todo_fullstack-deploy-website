// server.js (Backend)
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ---- Frontend serve karne ke liye ----
app.use(express.static(path.join(__dirname))); 
// Isse index.html, style.css, script.js root par chalenge

let tasks = []; // Memory storage (jab tak server chal raha hai)

// ✅ API Routes

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Add new task
app.post("/tasks", (req, res) => {
  const task = req.body.task;
  if (task) {
    tasks.push({ id: Date.now(), text: task });
    res.json({ message: "Task added!", tasks });
  } else {
    res.status(400).json({ message: "Task text is required" });
  }
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  tasks = tasks.filter((t) => t.id !== taskId);
  res.json({ message: "Task deleted!", tasks });
});

// ✅ Root route (sirf safety ke liye)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
