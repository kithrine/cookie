import taskModel from "./taskModel.js";

const taskGetMany = async (req, res) => {
  const { field, value } = req.params

  console.log("field", field, "value", value)

  if (field && value) {
    try {
      if (field === "status") {
        const tasks = await taskModel.find({ [field]: value })
        console.log("taskGetMany tasks", tasks)
        res.status(200).json({ success: true, "tasks": tasks })
      }
      else {
        const tasks = await taskModel.find({ [field]: value, status: "Active"})
        res.status(200).json({ success: true, "tasks": tasks })
      }
    }
    catch (err) {
      console.log(err)
      res.status(500).json({ success: false, "tasks": [], "message": "Error finding tasks" })
    }
  }
  else {
    // const tasks = await taskModel.find()
    // console.log("taskGetMany", tasks)
    res.status(500).json({ success: false, "tasks": [], "message": "Error finding tasks" })
  }
}

export default taskGetMany