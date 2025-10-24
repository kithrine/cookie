import taskModel from "./taskModel.js";

const taskDelete = async (req, res) => {
  const { id } = req.params

  // Validation
  if (!id || id === "") {
    res.status(500).json({ message: "Task information not valid." });
  } else {
    const task = await taskModel.findOneAndDelete({ _id: id })
    res.status(200).json({ success: true, task: task, message: "Task deleted."})
 
  }
}

export default taskDelete