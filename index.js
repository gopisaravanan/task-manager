require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const taskRoutes = require("./src/routes/task.routes");

app.get("/", (req, res) => {
  res.json({
    name: process.env.APP_NAME,
    version: process.env.APP_VERSION,
    status: "Running"
  });
});

app.use("/tasks", taskRoutes);

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
