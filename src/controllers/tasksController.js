import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, "../../data/tasks.json");

export const getTasks = (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    res.json({
      success: true,
      tasks: data,
    });
  } catch (err) {
    console.error("Error reading tasks:", err);
    res.status(500).json({ success: false, error: "Failed to read data" });
  }
};

export const addTask = (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    const { title, priority } = req.body;

    const newTask = {
      id: data.length + 1,
      title: title,
      priority: priority,
    };

    data.push(newTask);
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), "utf8");

    res.json({
      success: true,
      message: "Task added",
      data: newTask,
    });
  } catch (err) {
    console.error("Error saving task:", err);
    res.status(500).json({ success: false, error: "Failed to save data" });
  }
};
