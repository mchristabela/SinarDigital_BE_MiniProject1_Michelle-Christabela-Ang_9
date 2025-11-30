import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, "../../data/data.json");

export const getMoods = (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    res.json(data);
  } catch (err) {
    console.error("Error reading moods:", err);
    res.status(500).json({ error: "Failed to read data" });
  }
};

export const addMood = (req, res) => {
  try {
    const { mood, reason, date } = req.body;
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    if (!data.moods) data.moods = [];
    data.moods.push({ mood, reason, date });
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), "utf8");
    res.redirect("/moods.html");
  } catch (err) {
    console.error("Error saving mood:", err);
    res.status(500).json({ error: "Failed to save data" });
  }
};