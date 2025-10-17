import taskModel from "./taskModel.js";

const taskGetAll = async (req, res) => {
  const { field, value } = req.params

  console.log("field", field, "value", value)

  if (field && value) {
    //do stuff
    const tasks = await taskModel.find({ [field]: value })
    console.log("taskGetAll tasks", tasks)
    res.status(200).json({ success: true, "tasks": tasks })
  }
  else {
    const tasks = await taskModel.find()
    console.log("taskGetAll", tasks)
    res.status(200).json({ success: true, "tasks": tasks })
  }
}

export default taskGetAll