import express from "express";
import auth from "../middlewares/auth";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,statusTrigger
} from "../controllers/taskController";

const router = express.Router();

router.use(auth);

router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.put('/:id/update',statusTrigger);
export default router;
