const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb+srv://vidyabadvelu19_db_user:pr63NwGJq9VKH5st@cluster0.in8mcwg.mongodb.net/task-management")
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));
// Enable cors at the server side. 
const cors = require('cors')
const corsOption = {
    origin: ['http://localhost:3000'],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE","PATCH"],
}
app.use(cors(corsOption));
// Task Schema
const taskSchema = new mongoose.Schema({
    taskId: Number,
    title: String,
    description: String,
    status: String,
    priority: String
});

// Task Model
const Task = mongoose.model("Task", taskSchema, "Tasks");

// Home Route
app.get("/", (req, res) => {
    res.send("Task Manager App is running successfully!");
});

// Add Task
app.post("/tasks", async (req, res) => {
    const task = new Task(req.body);
    await task.save();
    res.send("Task added successfully");
});

// Get All Tasks
app.get("/tasks", async (req, res) => {
    const output = await Task.find();
    res.send(output);
});

// Get Task by ID
app.get("/tasks/:id", async (req, res) => {
    const task = await Task.findOne({
        taskId: parseInt(req.params.id)
    });

    if (!task) {
        return res.status(404).send("Task not found");
    }

    res.send(task);
});

// Delete Task
app.delete("/tasks/:id", async (req, res) => {
    const result = await Task.findOneAndDelete({
        taskId: parseInt(req.params.id)
    });

    if (!result) {
        return res.status(404).send("Task not found");
    }

    res.send("Task deleted successfully");
});