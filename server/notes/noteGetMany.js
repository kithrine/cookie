import noteModel from "./noteModel.js";

const noteGetMany = async (req, res) => {
  const { field, value } = req.params

  console.log("field", field, "value", value)

  if (field && value) {
    try {
      if (field === "status") {
        const notes = await noteModel.find({ [field]: value })
        console.log("noteGetMany notes", notes)
        res.status(200).json({ success: true, "notes": notes })
      }
      else {
        const notes = await noteModel.find({ [field]: value, status: "Active"})
        res.status(200).json({ success: true, "notes": notes })
      }
    }
    catch (err) {
      console.log(err)
      res.status(500).json({ success: false, "notes": [], "message": "Error finding notes" })
    }
  }
  else {
    // const notes = await noteModel.find()
    // console.log("noteGetMany", notes)
    res.status(500).json({ success: false, "notes": [], "message": "Error finding notes" })
  }
}

export default noteGetMany