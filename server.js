const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

app.use(express.json());

let tasks = [];

// GET all tasks
app.get("/tasks", (req, res) => {
  const { category, search } = req.query;

  let filteredTasks = tasks;

  // filter by category
  if (category) {
    filteredTasks = filteredTasks.filter(
      (task) =>
        task.category.toLowerCase() === category.toLowerCase()
    );
  }

  // search by title
  if (search) {
    filteredTasks = filteredTasks.filter(
      (task) =>
        task.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(filteredTasks);
});

// ADD a task
app.post("/tasks", (req, res) => {
  if (!req.body.title) {
    return res.json({ message: "Title is required" });
  }

  const newTask = {
    title: req.body.title,
    completed: false,
    category: req.body.category || "General",
    dueDate: req.body.dueDate || null
  };

  tasks.push(newTask);
  res.json(newTask);
});

// DELETE a task
app.delete("/tasks/:index", (req, res) => {
  const index = parseInt(req.params.index);

  if (isNaN(index) || index < 0 || index >= tasks.length) {
    return res.json({ message: "Invalid index" });
  }

  tasks.splice(index, 1);

  res.json({ message: "Task deleted" });
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});



app.put("/tasks/:index", (req, res) => {
  const index = parseInt(req.params.index);

  if (isNaN(index) || index < 0 || index >= tasks.length) {
    return res.json({ message: "Invalid index" });
  }

  // toggle logic
  tasks[index].completed = !tasks[index].completed;

  res.json(tasks[index]);
});

app.use(express.json());
app.put("/tasks/:index", (req, res) => {
  const index = req.params.index;

  tasks[index].completed = !tasks[index].completed;

  res.json(tasks[index]);
});