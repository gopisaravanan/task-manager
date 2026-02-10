const express = require("express");
const router = express.Router();

let tasks = [
  { id: 1, title: "Learn Express", completed: false }
];

// GET all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// CREATE task
router.post("/", (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  res.json(newTask);
});

// UPDATE task
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) return res.status(404).send("Task not found");

  task.completed = req.body.completed;
  res.json(task);
});

// DELETE task
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.send("Deleted");
});

module.exports = router;
