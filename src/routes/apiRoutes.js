import express from "express";
import { getMoods, addMood } from "../controllers/apiController.js";
import { getTasks, addTask } from "../controllers/tasksController.js";

const router = express.Router();

router.get("/moods", getMoods);
router.post("/moods", addMood);

router.get("/tasks", getTasks);
router.post("/tasks", addTask);

export default router;
