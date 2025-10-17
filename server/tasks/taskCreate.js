import taskModel from "./taskModel.js"

const taskCreate = async (req, res) => {
  const { title, text, priority, status, date, pinned } = req.body

  // Validation
  if ((!text || text == "") || (!priority || priority == "") || (!status || status == "")) {
    res.status(500).json({ "message": "Task information not valid." })
  } else {
    const task = await taskModel.create({ title, text, priority, status, date, pinned })
    console.log("taskCreate", task)
    res.status(200).json({ success: true, message: "Task created!", task: task })
  }
}

export default taskCreate