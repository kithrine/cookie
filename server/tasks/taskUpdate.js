import taskModel from "./taskModel.js";

const taskUpdate = async (req, res) => {
  const { id } = req.params
  const { title, text, priority, status, date, pinned } = req.body
  console.log("BACKEND TASKUPDATE***** id", id)

  // Validation would go here lol
  const task = await taskModel.findOneAndUpdate({ _id: id }, { title, text, priority, status, date, pinned }, { new: true})

  console.log("taskUpdate task", task)
  res.status(200).json({ success: true, task: task, "message": "Successfully updated task."})
}

// make sure passing in the whole task object everytime
export default taskUpdate