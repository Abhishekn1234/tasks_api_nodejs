import Task from "../models/Task";

export async function createTask(req: any, res: any) {
  const task = await Task.create({
    user: req.user._id,
    title: req.body.title,
  });
  res.json(task);
}

export async function getTasks(req: any, res: any) {
  const tasks = await Task.find({ user: req.user._id });
  res.json(tasks);
}

export async function updateTask(req: any, res: any) {
  try {
    const { id } = req.params;

    
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }
    // console.log(id);
    

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    // console.log(task);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);

  } catch (error: any) {
    res.status(500).json({
      message: "Server error while updating task",
      error: error.message,
    });
  }
}


export async function deleteTask(req: any, res: any) {
  await Task.deleteOne({ _id: req.params.id, user: req.user._id });
  res.json({ message: "Task deleted" });
}

export async function statusTrigger(req: any, res: any) {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.completed = !task.completed; 
  await task.save();

  res.json(task);
}
