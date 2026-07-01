const {Router} = require("express")
const { addTask, updateTaskStatus, getTasksByStatus, deleteTask, searchTask, taskCount } = require("../controller/tasks.controller")



const taskRouter = Router()


taskRouter.get("/tasks", getTasksByStatus)
taskRouter.post("/add_task", addTask)
taskRouter.put("/update_task/:id", updateTaskStatus)
taskRouter.delete("/delete_task/:id", deleteTask)
taskRouter.get("/tasks", searchTask)
taskRouter.get("/boards/1/task-count", taskCount)



module.exports = taskRouter 

// filter?status=Pending getTasksByStatus
///search?title=api searchTask

// GET    /boards
// POST   /tasks
// PUT    /tasks/1
// DELETE /tasks/1
// GET    /tasks/filter?status=Pending
// GET    /tasks/search?title=API
// GET    /boards/1/task-count
// GET    /boards/1/statistics
